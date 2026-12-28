# Groove Engineer — Tài liệu chuẩn hóa FDE & Hệ sinh thái AI Coding Agent

Tài liệu này là **bản chuẩn mới nhất** *(quy chuẩn nội bộ Groove Engineer, đã phản biện chéo qua 4 họ model: Antigravity/Gemini, Claude Code, Codex/GPT và Grok)* định nghĩa hệ thống **Groove Engineer** dành cho kỹ sư thực chiến kiểu **FDE (Forward Deployed Engineer)**.

---

## 0. Nguyên tắc tách 2 mặt phẳng (Không trộn lẫn)

Mọi thiết kế trong tài liệu này tách rạch ròi 2 mặt phẳng để tránh áp nhầm tư duy dev-time vào runtime production:

| Mặt phẳng | Phạm vi | Thành phần chính | Mục tiêu tối ưu |
| :--- | :--- | :--- | :--- |
| **A. Build Harness** *(Dev-time)* | Công cụ AI FDE dùng để nghiên cứu, thiết kế, code, review, test. | `AGENTS.md`, `SKILL.md`, `Hooks`, `MCP`, CLI (`Antigravity`, `Claude`, `Codex`, `Grok`), `Two-Axis Routing`. | Tốc độ vào guồng, kỷ luật kỹ thuật, tiết kiệm context & giờ review. |
| **B. Deployed System** *(Delivery & Runtime)* | Hệ thống AI / phần mềm triển khai chạy thật tại doanh nghiệp khách hàng. | Vòng đời FDE **3 chặng lặp + 3 luồng xuyên suốt**, `00-contract.md` → `05-runbook.md`, RBAC/IAM, Eval (`Shadow → Canary`), Telemetry, Adoption. | Độ tin cậy, tuân thủ bảo mật, chi phí/tác vụ, khách tự vận hành được. |

---

## 1. Mặt phẳng A — Kiến trúc Build Harness & Quản trị Context

### Bản đồ 5 lớp thành phần
| Nhóm | Badge | Vai trò | Mức chuẩn hóa |
| :--- | :---: | :--- | :--- |
| **Agent Loop, LLM nội bộ, Built-in Tools** | `CORE` | Vòng lặp `while`, suy luận model, tool gốc (Read/Edit/Bash), OS Sandbox. | Riêng từng hãng (không sửa được) |
| **Model Router / Orchestrator / Permissions** | `CONFIG` | Chọn model, mức suy luận, bật Orchestrator / `opusplan` / Subagents. | Riêng từng hãng (chỉ cấu hình) |
| **`AGENTS.md` & `MCP Servers`** | `CUSTOM` `★ STANDARD` | Chỉ dẫn luôn bật (`AGENTS.md`) và giao thức kết nối dữ liệu/tool ngoài (`MCP`). | **Chuẩn mở** (Linux Foundation AAIF) |
| **`SKILL.md` (Agent Skills)** | `CUSTOM` `★ STANDARD` | Quy trình chuyên sâu nạp theo nhu cầu (`SKILL.md` + `references/` + `scripts/`). | **Chuẩn mở** (định dạng chung; discovery tùy CLI) |
| **Hooks** | `HOOK` | Script vệ sinh nhẹ theo sự kiện (format, lint nhanh, nhắc kỷ luật). | Chuẩn thực tế (*de facto*, schema tùy CLI) |

### Quy tắc `AGENTS.md`, `SKILL.md`, Hooks, Context Rot & MCP Tool Bloat
- **`AGENTS.md` / `CLAUDE.md` (Always-on):** Giữ ngắn (<150–200 dòng), chỉ ghi quy ước luôn đúng. Cắt tỉa định kỳ mỗi sprint để chống **Doc Drift** (tài liệu cũ mâu thuẫn code mới làm agent tệ hơn cả khi không có file). *(Lưu ý: Claude Code vẫn đọc `CLAUDE.md` làm file gốc — cần import `@AGENTS.md` nếu dùng chung đa CLI).*
- **Tách rạch ròi Instruction Hierarchy vs. Skill Discovery:**
  - **Instruction Hierarchy:** `Global → Repo Root → Subdir` (càng gần file đang sửa càng ưu tiên cao hơn; phần lớn được **nối cộng dồn** vào context, riêng Codex `AGENTS.override.md` **thay thế** `AGENTS.md` cùng cấp; Claude nạp subdir động khi đọc file trong đó).
  - **Rule an toàn (Managed / Security):** **Non-overridable (`deny-wins`)** — **chỉ có hiệu lực cưỡng chế khi đặt ở Managed Settings / Permission Policy / OS Sandbox / CI** (Markdown tự nó chỉ tác động theo xác suất).
  - **Skill Discovery (tùy CLI, KHÔNG phải mọi CLI đều "Codebase đè Global"):** Claude Code theo thứ tự `Enterprise > Personal (~/.claude/skills) > Project`; Antigravity theo thứ tự `Project (Workspace) > Declared (skills.json) > Global > Built-in`; Codex & Grok hiển thị **cả hai** kèm path/namespace khi trùng tên.
- **`SKILL.md` (Progressive Disclosure 3 tầng):** Tầng 1 nạp catalog siêu nhẹ lúc `SessionStart` (`name + path`, ± `description` — Codex `0.176+` mặc định bỏ `description`); Tầng 2 nạp thân `SKILL.md` **bên trong Agent Loop** qua tool `Skill`/đọc file hoặc gọi thẳng `/<skill>` / `$<skill>`; Tầng 3 mới đọc `references/` và chạy `scripts/` khi cần. Bắt đầu tinh gọn với 3 skill lõi: `fde-discovery`, `fde-verify-gate`, `fde-extract`.
- **Chống Miss Skill khi Context bị cắt (2 loại cắt & 2 cột phòng thủ + Lưới Hạ tầng):**
  - *Loại A — Cắt Catalog lúc mở phiên (Budget Overflow — VD Claude Code ~1% context, skill ít dùng thành names-only; Codex 0.176+ ẩn description):* Chuyển quy ước theo thư mục sang **Path-scoped Rules** (`paths:` / glob), đặt **bảng Routing 5 dòng** trong `AGENTS.md`/`CLAUDE.md`, hoặc gắn **`UserPromptSubmit` Hook** (Router bơm `additionalContext` hoặc `Forced-Eval` ép chấm YES/NO).
  - *Loại B — Cắt giữa phiên (Context Compaction làm rơi/cắt bớt thân `SKILL.md` đã đọc):* Dùng cặp hook **`PreCompact` → `SessionStart[compact]`** tự đọc lại state/skill từ đĩa để re-inject, tách việc nặng sang **Subagent preload `skills:`** (hoặc chủ động `/clear` + state file), và gắn **`PreToolUse` Skill-Gate** (`Exit 2` / JSON `deny`) làm lớp phụ trước Permission/CI/IAM.
- **Hooks (không phải "tường lửa không thể miss"):** `PreToolUse` chỉ chặn khi trả `Exit 2` hoặc JSON `deny`, và vẫn phải đi qua **Permission / OS Sandbox**; sai matcher, timeout hoặc lỗi script (`Exit 1`) đều **fail-open** (không chặn). `PostToolUse` chỉ hậu kiểm/redact hoặc sửa output (`overwriteResult` trên Antigravity / `updatedToolOutput` trên Claude Code; không thể hoàn tác lệnh đã chạy). `Stop` chạy cuối mỗi lượt (cần cờ `stop_hook_active` chống vòng lặp vô hạn); `SessionEnd` chạy khi đóng phiên (trên Claude Code chạy cả khi `/clear`).
- **Chống Context Rot & MCP Tool Bloat:**
  - Nếu nạp trước toàn bộ schema (khi chưa bật deferred/Tool Search), cắm 3–4 MCP server có thể ngốn 15k–40k token ngay lượt 0, phá lợi ích gọn nhẹ của `SKILL.md` → **giới hạn ngân sách MCP theo phiên** hoặc ưu tiên CLI wrapper nhẹ.
  - Bắt buộc `/clear` hoặc mở phiên mới khi chuyển tác vụ lớn (tránh *Context Rot* sau ~30–50 tool calls *(ngưỡng kinh nghiệm)*).

### 8 Rủi ro thực tế khi vận hành `AGENTS.md` & `SKILL.md` ở quy mô Team *(Tổng hợp 4 họ Model)*
Quản lý `AGENTS.md` và `SKILL.md` như **production software artifact** (có `owner`, `version`, `last_verified`, vòng đời `experimental → stable → deprecated`):

| Mức | Rủi ro | Biểu hiện chính | Cách giải quyết |
| :---: | :--- | :--- | :--- |
| **P0** | **Supply Chain & `scripts/` độc hại** | Skill ngoài chạy `scripts/` bằng quyền dev đọc `.env`/SSH hoặc bị *rug pull* sau update. | Pin commit SHA, internal registry, cấm `curl \| bash`, chạy trong OS Sandbox + cred ngắn hạn. |
| **P0** | **Prompt Injection & đầu độc `AGENTS.md`** | Issue/README chứa lệnh ẩn lừa agent lộ secret hoặc tự ghi chỉ thị độc vào `AGENTS.md`. | Khóa `CODEOWNERS` **kèm Branch Protection / Required Review** cho `AGENTS.md`/`skills/**`, CI quét Unicode ẩn & HTML comment, tách dữ liệu không tin cậy. |
| **P0** | **Nhầm Markdown là tường lửa & lộ secret** | Ghi *"cấm chạy migration prod"* đúng 50 lần, lần 51 vẫn chạy; dev ghi key/PII vào `.md`. | Việc cấm tuyệt đối → khóa ở Permission / CI / IAM; bật secret scan cho file `.md`, cấm ghi PII. |
| **P1** | **Doc Drift & Script Rot** | Repo đổi lệnh/cấu trúc nhưng `.md` cũ → agent làm sai âm thầm. | Single Source of Truth (trỏ `package.json`/`Makefile`), CI test đường dẫn & toàn bộ `scripts/`. |
| **P1** | **Xung đột chỉ dẫn giữa các tầng** | Global, Repo, Subdir, Skill bảo trái ngược nhau giữa các máy dev. | Phân vai cứng (Org = bảo mật, Repo = invariants, Skill = workflow); override cá nhân chỉ được *siết thêm*. |
| **P1** | **Portability Drift đa CLI** | Chạy mượt trên Claude Code nhưng hỏng/bỏ qua im lặng trên Codex, Grok, Antigravity. | `AGENTS.md` làm chuẩn (`CLAUDE.md` import `@AGENTS.md`), skill tool-agnostic (CLI/POSIX), smoke test đa CLI. |
| **P2** | **Context Bloat & Loãng chỉ dẫn** | Nhồi 800+ dòng `"QUAN TRỌNG!!!"` → tốn token và agent quên luật lõi (*Lost in the Middle*). | Budget cứng CI (≤ 150–200 dòng), đẩy rule deterministic sang linter, dọn workaround model cũ khi nâng đời. |
| **P2** | **Over-triggering / Bắn nhầm** | Sửa typo cũng kích hoạt quy trình review/deploy nặng; skill chồng lấn. | Đặt skill theo workflow hẹp, ghi rõ `Use when` + `Do NOT use when`; skill side-effect chỉ gọi thủ công; eval 10+/10−. |

- **5 chỉ số đo sức khỏe hệ thống Skills/Instructions:** *Skill Trigger Precision* · *Instruction Compliance Rate* · *Context Overhead* · *Cross-Agent Consistency* · *Skill Freshness*.

### Compatibility Matrix (Không giả định mọi CLI hành xử giống hệt nhau)
Mỗi CLI và từng phiên bản có khác biệt rõ rệt: **Antigravity** (`Orchestrator` Gemini Neon/Carbon/Argon ↔ Helium/Hydrogen + `Rules` có glob & budget + Plugins/Sidecars + `hooks.json`), **Claude Code** (`CLAUDE.md` + `.claude/rules/` + `.claude/skills/` + `.claude/agents/` + `/model opusplan` opt-in), **Codex CLI** (`AGENTS.md`/`AGENTS.override.md` + `.rules` là exec policy ngoài sandbox + Parallel Agent Threads với `default/explorer/worker`, Worktree opt-in), **Grok CLI** (`Harness Compatibility` `[compat.claude]`/`[compat.cursor]` + Rhai Workflows `.grok/workflows/` + Subagents shared workspace mặc định, `--worktree` opt-in). Mọi repo áp dụng Groove Kit phải có **bảng kiểm tương thích + smoke test** cho đúng CLI/version đang dùng.

---

## 2. An toàn Hạ tầng & Quản trị Dữ liệu xuyên Vendor (*Cross-Vendor Data Governance*)

- **Bảo mật nằm ở tầng Hạ tầng (không tin Hook làm tường lửa):** OS Sandbox, credential quyền tối thiểu, chặn egress, phòng **Prompt Injection gián tiếp** từ dữ liệu khách đi qua MCP/repo.
- **Chính sách đa Vendor & Tài khoản (P0 khi chạy đa CLI):**
  1. **Tài khoản thuê bao cá nhân vs. API Enterprise:** Gói thuê bao CLI cá nhân thường **không đi qua Central AI Gateway** và có điều khoản ZDR khác API → với dữ liệu khách hàng, **chỉ được dùng API/Enterprise tier đã ký DPA/ZDR/Data Residency** đi qua Gateway.
  2. Lớp **DLP / Redaction** lọc PII và secret trước khi dữ liệu rời máy **và trước khi ghi vào Audit Log** (kèm chính sách retention & xóa log định kỳ).
  3. **Thu hồi toàn bộ credential của Pod TRƯỚC buổi Exit (Chặng ③)** và kiểm chứng bằng audit log.
- **Chế độ tối thiểu (*Degraded Mode*):** Tách rõ 2 ngữ cảnh: (a) *Planned single-vendor/air-gapped* (Groove Kit chạy mượt với 1 model nội bộ/private endpoint, không cần MCP) và (b) *Runtime fallback* (**fail-closed** về bảo mật — chỉ giảm năng lực model, tuyệt đối không fallback sang endpoint chưa có ZDR).

---

## 3. Mặt phẳng B — Mô hình vận hành FDE chuẩn thực tế (3 Chặng lặp + 3 Luồng xuyên suốt)

FDE lấp khoảng trống **"Deployment Gap"** giữa năng lực lõi/AI và production doanh nghiệp (không phải Sales Eng, Slide Architect hay Outsource Agency). Thay vì Waterfall 6 pha chia vụn phòng ban, FDE vận hành theo **1 Pod sở hữu đầu cuối** (`Delta` — Kỹ sư triển khai + `Deployment Strategist` — phụ trách nghiệp vụ/adoption) phối hợp với **3 ghế cố định phía khách hàng từ Ngày 1** (`Operator` dùng mỗi ca · `Sponsor` giữ tiền & quyền KILL · `Controller` giữ data/security) và **1 người nhận tín hiệu bên Core Product**:

```text
3 CHẶNG LẶP THEO TUẦN:
  ① Embed & Scope (Wedge)  ◀──▶  ② Forward Build & Live Slice (Ship)  ◀──▶  ③ Adoption, Expand & Transition (Scale/Exit)
     [Cổng: WEDGE + ACCESS]          [Cổng: BELIEF (dùng thật & số nhích)]     [Cổng: EXIT (N chu kỳ) / Use Case #2]
     (KILL được ở mọi thời điểm nếu thiếu Operator, thiếu đường data, hoặc không ai đứng tên con số)

3 LUỒNG CHẠY XUYÊN SUỐT TỪ NGÀY 1 (KHÔNG NHỐT THÀNH PHA Ở CUỐI):
  • Luồng A — Access & Safety Constraints: RBAC/IAM, VPC, tách riêng ca gây hại (Harm Cases), ràng buộc mọi cổng.
  • Luồng B — Eval + Business Metric + Adoption: FDE & Operator cùng sở hữu từ tuần 1 (Golden + Baseline + Override rate).
  • Luồng C — Weekly Core Product Echo: Phiếu phản hồi hằng tuần ("hack X vì nền tảng thiếu Y") đẩy về Core liên tục.
```

### 6 Living Artifacts (Nguồn sự thật sống — Không commit PII lên Git)
*Quy tắc xung đột:* **Enterprise Security/Compliance > `00-contract.md` > mọi artifact khác**; mọi artifact phải gắn phiên bản/ngày cập nhật vào DoD của từng cổng.

| Artifact | Vai trò & Yêu cầu bắt buộc |
| :--- | :--- |
| **`00-contract.md`** *(Ký tuần 1)* | Đủ tên **3 ghế phía khách (`Operator`, `Sponsor`, `Controller`) + FDE Pod**, Baseline người làm tay (ai đo, đo bao lâu), KPI + **Adoption** (tách rõ *"đã demo"* vs *"đã dùng thật"*), Cost/task (có trần), Timebox từng chặng, ngưỡng `GO / PIVOT / KILL`, **quyền tái sử dụng IP**. |
| **`01-problem-kpi.md`** | Luồng công việc As-Is, phạm vi cắt gọn, danh sách ca biên. |
| **`02-poc-feedback.md`** | Lát cắt thử nghiệm, phản hồi thật từ end-user, lỗi nghiệp vụ lộ ra. |
| **`03-security-arch.md`** | Ranh giới dữ liệu, RBAC/ABAC, Sandbox, chặn egress, DLP/ZDR, quy trình thu hồi cred **trước buổi Exit**. |
| **`04-evals/`** *(Xuyên suốt 3 chặng)* | **Repo chỉ giữ script & con trỏ; dữ liệu PII nằm tại kho khách.** Vòng lặp: `Baseline → Offline Eval → Shadow → Canary → Lỗi Prod về Regression Set`. Với bài toán phi tất định: dùng **tập holdout**, chạy lặp nhiều lần, **Rubric theo mức thiệt hại nghiệp vụ + LLM-as-a-Judge có calibrate với Human** (không chỉ dừng ở 20–30 ca). |
| **`05-runbook.md`** | Fallback, Rollback, ai liên hệ khách khi sự cố, quyết định *KILL hay hotfix*, chữ ký nhận vận hành của Owner. |

### 5 Rủi ro làm dự án FDE sập hoặc kẹt không Exit được *(Tổng hợp 4 họ Model)*
| Rủi ro | Biểu hiện thực tế | Giải pháp cụ thể |
| :--- | :--- | :--- |
| **Chính trị 3 ghế** | Sponsor hào hứng, Controller ngâm quyền, Operator né dùng; sếp ngoài 3 ghế đổi scope. | Chưa đủ 3 chữ ký + access đã test chạy được + SLA blocker (<5 ngày) thì chưa Ship; ngoài `00-contract.md` thì không làm; tạo *Win-for-Operator* tuần 1–2. |
| **Custom Trap** *(Consulting Creep)* | Mỗi khách 1 fork vì AI code quá nhanh (`Build Cost ≠ Ownership Cost`). | Phân loại *Config / Reusable Core / Bespoke*; Bespoke bắt buộc có trần, chủ bảo trì & sunset date; thêm scope phải bỏ mục cũ hoặc ký change order. |
| **Adoption ảo** | Demo đẹp, Eval cao do Pod tự chạy, nhưng Operator vẫn dùng Excel song song. | Chỉ tính hành động của Operator trên tổng workload đủ điều kiện; **từ khi có Live Slice**, duy trì **1 ngày/tuần Pod vắng mặt** để Operator tự chạy thật; chốt ngày tắt quy trình cũ. |
| **Echo tắc ở Core** | Weekly Echo thành email, Core im lặng → local patch thành sản phẩm ngầm. | Tối đa 3–5 mục Echo đang mở (ưu tiên xin *extension points* SDK/webhook); SLA Core trả lời 5 ngày + 10–20% capacity Core + ghi sẵn mặc định nếu Core im. |
| **Bàn giao thất bại** *(Exit Cliff)* | Đủ 6 artifact nhưng sự cố vẫn gọi FDE; credential còn trên tài khoản Pod. | *Exit-from-Day-1* + *Kill Criteria* trong `00-contract.md`; **Reverse Shadowing 2 tuần cuối** (khách tự xử lý sự cố/rollback/xoay cred); **gỡ cred Pod trước buổi Exit**. |

---

## 4. Chiến lược Thực thi 2 Trục (*Two-Axis Risk & Escalation*)

Không dùng *Tính đảo ngược* để quyết định *Số lượng Model* — phải **tách làm 2 trục độc lập**:

### Trục 1 — Governance (`Reversibility + Blast Radius + Detectability`) → Quyết định Mức Kiểm Soát
- **Trigger cứng theo đường dẫn file (CI kiểm, không để agent tự đoán):** `auth`, `schema/migration`, `ghi dữ liệu prod`, `gửi ra ngoài (egress)`, `tiền`, `PII`.
- **Cơ chế cưỡng chế thật:** CI required review, agent không có credential prod, bắt buộc **dry-run + reconciliation + restore rehearsal** (thực chất hơn gọi thêm 2 model cho ca migration đã có quy trình chuẩn).

### Trục 2 — Escalation (`Uncertainty + Parallelizability + Verifiability`) → Quyết định Số Lượng Model
- **Mặc định (`Single Frontier Lead` — thực tế ~80%):** Giữ Prompt Cache (giảm 75–95% chi phí input lặp lại), tránh *Context Tax*. Dùng cho việc rõ phạm vi, có test độc lập.
- **Nấc thang trung gian — `Test-Time Compute / Reasoning Budget`:** Trước khi fan-out sang model khác, hãy thử **tăng mức suy luận (`reasoning effort` / thinking tokens) của chính Lead Model** — vẫn giữ nguyên Prompt Cache và tránh chi phí tổng hợp đa model.
- **Khi bật `Multi-Model Escalation` (thực tế ~20% — đo lại sau vận hành, không ép làm luật cứng):** Chỉ kích hoạt khi **thiệt hại kỳ vọng tránh được > tổng chi phí cold context + độ trễ + giờ Human hòa giải**, với 3 mẫu có trần ngân sách:
  1. **`Parallel 1-Shot Exploration`:** 2–3 họ model chạy độc lập 1 lượt cho bài toán mở / độ bất định cao (research, thị trường, debug race condition).
  2. **`Write–Review Separation`:** Đưa *clean diff + spec* (khác context để tránh điểm mù chung) cho họ model khác soi độc lập. *(Lưu ý: CI do chính agent viết cùng điểm mù với code — không phải lưới an toàn độc lập).*
  3. **`Parallel Branching + Objective Eval`:** Thử song song nhiều nhánh trên Git Worktrees chỉ khi có oracle/test độc lập chấm được.
- **Quy trình phân xử bất đồng (*Disagreement Resolution*):** **Cấm biểu quyết theo đa số** và cảnh giác *Eloquence Bias* / *Self-Preference Bias* của Lead. Bắt buộc ghi nhận *giả định, bằng chứng, phản ví dụ và ý kiến thiểu số*; thiếu bằng chứng quyết định thì chạy thí nghiệm nhỏ hoặc đẩy lên Domain Owner.
- **Anti-Pattern:** Không dùng **`Multi-Round Debate`** (tranh luận 3–4 vòng) vì dễ gây *Sycophancy & Consensus Collapse* và *Correlated Failure*.

### Thuật ngữ chuẩn toàn ngành cho Điều phối Đa Model *(dùng giao tiếp xuyên mọi framework/CLI)*
- **Tên mô hình kiến trúc:** **`Orchestrator–Worker`** *(chuẩn phổ biến nhất — Anthropic)*, tương đương **`Supervisor–Worker`** *(LangGraph)* hoặc **`Lead–Subagent`** *(giới AI Coding Agent)*.
- **Agent trung tâm** *(VD: Antigravity)*: **`Lead Agent`** / **`Orchestrator`** / **`Coordinator`** — nắm ngữ cảnh chính (*Context Owner*), phát việc (*Dispatcher*) và tổng hợp (*Synthesizer*).
- **Các Agent được gọi sang** *(VD: Claude, Codex, Grok)*: **`Subagent`** / **`Worker Agent`** *(gọi làm xong trả kết quả về Lead = **Delegation**, khác với **`Handoff`** là chuyển hẳn quyền điều khiển cuộc hội thoại)*.
- **Luồng chạy & Trọng tài:** **`Fan-out / Fan-in`** *(gửi song song rồi gom tổng hợp)* · **`Cross-Model Review`** *(review chéo khác họ model)* · **`Objective Oracle`** *(CI/Test chấm khách quan)* · **`Human-in-the-Loop (HITL)`** *(người chốt khi bất đồng không có Oracle)*.

### 5 Rủi ro thực tế khi vận hành `Groove Engineer` & Bẫy tương tác chéo *(Tổng hợp 4 họ Model)*
- **Bẫy tương tác chéo nguy hiểm nhất (*Codex*):** *Groove Engineer càng hiệu quả, FDE càng dễ rơi vào Custom Trap* (`Build Cost ≠ Ownership Cost`).
- **4 lăng kính bổ trợ:** *Claude* (động cơ tổ chức, `Degraded Mode` cấm nới chính sách, *"không giải thích được thì không merge"*), *Codex* (kinh tế hệ thống, `Cost per Accepted Change`), *Grok* (trần cứng + mặc định khi im lặng, DLP cho cả tool output/snapshot), *Antigravity* (Prompt Cache breakage, *Role-locked Escalation*, *Verification Bundle*).

| Rủi ro | Biểu hiện | Giải pháp |
| :--- | :--- | :--- |
| **Chi phí & Latency ẩn (*Agent Tax*)** | Vỡ Prompt Cache; 20% escalation ngốn tỷ trọng lớn chi phí & thời gian chờ nếu brief béo. | Trần cứng (token/thời gian/retry); vượt trần hạ về Single Lead & thu hẹp scope; đo `Cost per Accepted Change`. |
| **Đồng thuận giả / *Frankenstein Code*** | 3 model cùng đồng ý giả định sai hoặc ghép patch xung đột theo khẩu vị Lead. | Đóng băng Task Card trước fan-out; model phụ không nhận kết luận của Lead; phân xử bằng **Objective Oracle** (test độc lập đã kiểm chứng). |
| **Human Bottleneck (*Rubber-stamping*)** | PR nghìn dòng xếp hàng, senior duyệt cho qua; CI xanh vì agent tự viết test. | Giới hạn WIP theo năng lực review + PR <300–400 dòng kèm *Verification Bundle*; rủi ro cao phải duyệt thiết kế trước. |
| **DPA/ZDR/DLP thủng lúc Escalate/Degrade** | Lọt dữ liệu sang vendor chưa duyệt; DLP bỏ sót tool output/log/snapshot. | **Central AI Gateway** (không DPA+ZDR = không có route); `Degraded Mode` là **fail-closed**; chỉ gửi diff đã redact + đặt hạn xóa log. |
| **Mòn kỹ năng & mất chủ sở hữu** | Senior thành người dọn rác AI; incident không ai nhận (*"Agent viết rồi"*). | **Single Human Owner** + *"không giải thích được thì không merge"*; bỏ KPI đếm số PR/% code AI; xoay vai **Human Lead** theo tuần. |

### Chọn `Lead Agent` đa ngành & Kinh tế Token *(Tách rõ Nguồn kiểm chứng vs. Giả thuyết)*

#### 1. Dữ liệu có nguồn kiểm chứng chính thức (2025–2026)
- **Độ đội token của Multi-Agent** *(Nguồn: Anthropic — "How we built our multi-agent research system")*: Single-agent tốn **~4×** token chat thường; Multi-agent (`Lead + Subagents` song song) tốn **~15×** token chat thường (đổi lại vượt trội **+90,2%** trên **eval nghiên cứu diện rộng nội bộ dùng toàn model Claude** — không ngoại suy thẳng sang coding hay đa hãng).
- **Bảng chênh lệch Prompt Cache (Lead) vs. Cold Context (Subagent)** *(Nguồn: Tài liệu API chính thức 4 hãng)*:
  | Hãng | Cache Read (Lead hưởng) | Cache Write / Phạm vi áp dụng | Lưu ý khi Fan-out chéo hãng |
  | :--- | :---: | :--- | :--- |
  | **Anthropic (Claude)** | **0,1×** *(giảm 90%)* | 1,25× (5 phút) / 2× (1 giờ) | Cache **không chia sẻ chéo** giữa các hãng. So sánh chéo hãng phải tính cả giá input nền từng model (cùng 1 mức giá nền, cold input đắt hơn 4–20× cache-read). |
  | **OpenAI (Codex/GPT)** | **0,05× – 0,1×** *(giảm tới 95%, tự động ≥1.024t)* | Write surcharge `1,25× (30m) / 2,5× (12h)` áp dụng từ **GPT-5.6+ Responses API** | Giá thực tế (*effective price*) phụ thuộc Cache Hit Rate hơn giá niêm yết. |
  | **Google (Gemini)** | **0,05× – 0,1×** *(Gemini 4: -95%; 2.5/3: -90%)* | Write `1,25×` cho Gemini 4 áp dụng từ **12/01/2027** (+ phí lưu trữ explicit) | Context 1M+ giúp đọc kho lớn nhưng lặp lại không cache rất tốn. |
  | **xAI (Grok)** | **0,15× – 0,25×** *(giảm 75–85% tùy đời)* | Cần giữ `prompt_cache_key`/`x-grok-conv-id`; >200k token giá **×2** | Chi phí cache-read cao hơn 3 hãng trên nhưng giá input nền cạnh tranh. |

#### 2. Bản đồ Chọn Model Doanh nghiệp toàn diện *(Đối chiếu Benchmark độc lập 2026)*
Trừ các doanh nghiệp bắt buộc khóa 1 vendor (*Degraded Mode*), kiến trúc mục tiêu là **Swappable Model Router (Central AI Gateway)** — coi Reasoning LLM, Multimodal/Vision, Image/Video Gen và STT/TTS Voice là các node API hoán đổi được:

| Mảng doanh nghiệp | Lead / Model gợi ý (2026) | Subagent / Node chuyên biệt | Cơ sở Benchmark & Thực tế |
| :--- | :--- | :--- | :--- |
| **Code · FDE · Plan** | **Claude** *(spec/kiến trúc)* · **Codex** *(patch/debug)* | Họ còn lại review diff · **Gemini** đọc log/sơ đồ · **Grok** tra sự cố mới | *Artificial Analysis Coding, SWE-bench Pro, Terminal-Bench* |
| **Legal · Finance · Strategy** | **Claude** hoặc **OpenAI GPT** | **Gemini** đọc kho SEC/phụ lục 1M+ · Họ kia soi lỗ hổng logic | *Vals.ai LegalBench & Finance Agent Benchmark* |
| **Content · Marketing** | **Claude** *(giọng văn, brand voice)* | **GPT** *(copy đa ngôn ngữ)* · **GPT-Image / Imagen / FLUX** *(tạo ảnh)* | *LMArena & Artificial Analysis Writing / Image Arena* |
| **Research · Socials** | **Claude / Gemini / GPT** *(Web Grounding)* | **Grok** *(tín hiệu realtime X)* · **Gemini** *(PDF báo cáo đối thủ)* | Tách *trinh sát social* khỏi *nguồn kiểm chứng* |
| **Video · Audio · PDF lớn** | **Antigravity (Gemini)** *(đọc hiểu 1M+)* | Tạo video + âm thanh gốc: **Kling · Veo · Wan · MiniMax** | Gemini mạnh đọc hiểu multimodal 1M+; *Video Arena* chấm **tạo video** (Elo) |
| **Sales · Support · TTS** | **Cascaded (`STT→LLM→TTS`)** hoặc **Native S2S** | Marketing VO: **ElevenLabs** · Realtime Sales: **Cartesia · Gemini Live · GPT-Live · Grok Voice** | *Speech Arena* (S2S p50 **0,6–0,7s**); telemetry ngành ghi nhận containment **62–88%** |

#### 3. Ước tính phân bổ tháng ở tỷ lệ 80/20 *(Mô hình toán học — cần hiệu chỉnh sau 2 tuần log thật)*
  - **Token thô:** Lead **~80–88%** / Subagents **~12–20%**.
  - **Chi phí thực tế ($):** Lead **~70–80%** / Subagents **~20–30%** *(tỷ trọng tiền của Sub cao hơn tỷ trọng token vì Cold Context; nếu vượt >35% là dấu hiệu brief quá béo)*. Với gói thuê bao CLI, chi phí biên bằng `$0` **trong hạn mức quota đã trả trước** (không áp dụng cho overage).
- **Công thức chặn Subagent đốt token:** Brief mỗi Sub **≤ 2k–6k token** (cấm forward lịch sử Lead) · Output **≤ 1,5k–2,5k token** *(với báo cáo dài `R` token đổ ngược về Lead ở hệ số write `1,25×` / read `0,1×`, chi phí Fan-in lặp lại xấp xỉ `R × (1,25 + 0,1 × số lượt còn lại)`)* · Tối đa **1–3 Subagent** · Tắt Sub gọi Sub con · Tách việc trích xuất (model rẻ) khỏi phản biện (frontier khác họ).

---

## 5. Đo ROI của chính Groove Kit & Lộ trình triển khai

1. **Bước 1 (Chạy được ngay — Degraded Mode):** Dựng `AGENTS.md` gốc + 3 `SKILL.md` lõi + 6 Living Artifacts (`00-contract.md` ký tuần 1) + 2 Hooks vệ sinh nhẹ + CI path checklist cho các vùng nhạy cảm.
2. **Bước 2 (Gắn lớp Escalation có quản trị):** Thêm script `groove-council` / `groove-review` **có kiểm tra danh sách vendor được duyệt (DPA/ZDR) + lọc secret/PII + trần ngân sách**.
3. **Bước 3 (Đo ROI & Đúc kết sau 2–3 dự án):** Benchmark `Single` vs `Same-model multi-agent` vs `Cross-model` trên cùng ngân sách; đo *tỷ lệ kích hoạt skill đúng, lỗi review chéo bắt thêm được, báo động giả, P95 latency, giờ người review*. Chỉ đưa về Global Groove Kit những mẫu đã chứng minh tái sử dụng và đã thanh lọc sạch logic/IP của khách cũ.

---

## 6. Năm trụ cột Thực chiến Doanh nghiệp (*Production Deep-Dive 2025–2026*)

### 6.0. Bản đồ 3 Tầng để Học từ Gốc → Ngọn *(Tách rõ Core · Standard · Pattern trộn)*
Để không bị ngộp trước hàng chục thuật ngữ mới mỗi tháng, luôn phân loại mọi concept vào đúng 3 tầng — **học vững Tầng 1 trước, rồi Tầng 2, cuối cùng mới đến Tầng 3**:

| Tầng | Bản chất & Thứ tự học | Các thành phần cụ thể | Cách nhận diện |
| :--- | :--- | :--- | :--- |
| **Tầng 1 · LÕI CỐT LÕI** *(Core Primitives — Học đầu tiên, không bao giờ lỗi thời)* | Nguyên tử vật lý/kỹ thuật nền tảng của mọi hệ thống AI. | ① **LLM & Context Window (RAM)** (token, attention, Prompt/KV-Cache, **Structured Outputs / Constrained Decoding**, **Test-Time Compute / Reasoning Budget**) · ② **Agent Loop (`while`) & Tool Calling** · ③ **Hạ tầng OS/Cloud** (Sandbox, IAM, CI/CD, Git) · ④ **Kho lưu & tìm kiếm (Ổ đĩa)** (File/MD, SQL, BM25, Vector, Graph). | Không phụ thuộc vendor hay trend; nắm chắc tầng này thì hiểu bản chất mọi hệ thống. |
| **Tầng 2 · CHUẨN GIAO TIẾP** *(Standards — Học thứ hai để ghép nối)* | Chuẩn mở liên hãng (`OPEN STANDARD`) & chuẩn thực tế (`DE FACTO`). | **Chuẩn mở:** `MCP` *(Agent↔Tool/Data)*, **`A2A` (Agent-to-Agent)** *(Agent↔Agent xuyên hệ thống)*, `AGENTS.md` *(AAIF)* · `OpenTelemetry GenAI` *(Development)* · `OAuth 2.1` *(IETF draft)* · `SKILL.md` *(định dạng mở, discovery tùy CLI)*.<br/>**De facto:** `Hooks Lifecycle` *(cùng ý tưởng, khác schema theo từng CLI)*. | Là "ổ cắm điện chung" để chuyển đổi qua lại giữa các CLI & công cụ mà không bị khóa chặt. |
| **Tầng 3 · TẦNG ỨNG DỤNG / TRỘN** *(Composite Patterns — Học sau cùng)* | Các kiến trúc/thuật ngữ 2025–2026 thực chất là **tổ hợp trộn từ Tầng 1 + Tầng 2**. | • **`Context Engineering`** = RAM + Tool Search + Masking + Compaction.<br/>• **`Context Graph` (Decision Traces)** = Graph + trục thời gian + nhật ký lý do quyết định *(bắt đầu bằng ADR/SQL)*.<br/>• **`Prospective Memory & Durable Execution`** = Ý định tương lai (`Intent Capsule`) + Trigger (`Time/Event-based`) + Checkpoint/Resume/Idempotency/Saga + Precondition Re-check *(Temporal, Restate, Cloudflare Workflows/Durable Objects Alarms)*.<br/>• **`Computer Use / GUI & Browser Agents`** = thao tác màn hình cho legacy ERP/SAP thiếu API *(mở rộng bề mặt injection qua GUI)*.<br/>• **`Dreaming / Sleep-time`** = Cron Job + LLM tóm tắt + Storage.<br/>• **`Orchestrator–Worker` & `Calibrated Eval`** = Agent Loop + Subagent + Gateway + Gold-set/Kappa/OTel. | Nghe có vẻ mới/phức tạp nhưng khi tách ra đều quay về các nguyên tử ở Tầng 1 + 2. Chỉ dùng khi bài toán thật sự cần. |

### 6.1. Eval Engineering & Observability *(Chống "cảm giác an toàn giả")*
- **Tại sao Judge mặc định dễ sai:** *Self-enhancement/family bias* (model thích output cùng họ), *position & verbosity bias* (chấm điểm cao cho câu trả lời dài dòng), và bẫy *raw accuracy* (90% ca pass → judge lười luôn đoán "Pass" đạt 90% accuracy nhưng **0% recall** khi có hallucination).
- **Quy trình Calibrate `LLM-as-a-Judge` với Human (Gold-set 100–200 traces thật):**
  - **Cohen's Kappa ($\kappa$):** Đo mức đồng thuận đã trừ may mắn ngẫu nhiên (ngưỡng phát hành: **$\kappa \ge 0.70$**; `< 0.40` là kém, `0.61–0.80` là khá tốt, `> 0.80` là rất chặt).
  - **TPR (Recall) & TNR (Specificity):** TPR đo khả năng bắt đúng lỗi/hallucination thật; TNR đo khả năng tránh báo động giả gây mệt cho kỹ sư.
  - **Lấy mẫu định kỳ hàng tháng** trên production trace để phát hiện *judge drift* khi nhà cung cấp cập nhật model nền.
- **Agent Tracing chuẩn mở:** Gắn **OpenTelemetry (OTel) GenAI semantic conventions** (trace toàn bộ chuỗi parent-child span: suy luận → gọi tool → subagent → token/latency) đẩy về **Langfuse** (dataset calibration + trace chính lượt chạy của LLM Judge) hoặc **Arize Phoenix** (phân cụm lỗi RAG/agent theo embedding).

### 6.2. Context Engineering & Kiến trúc Bộ nhớ Agent (*Bản đồ giải ngộp 2025–2026 — Tổng hợp 4 họ Model*)
*Phân biệt 1 câu:* **Context Engineering** là quản lý **RAM (Mặt bàn trong 1 phiên)** — chọn cái gì đặt lên bàn cho lượt suy luận hiện tại; còn **Memory Management** là quản lý **Ổ ĐĨA (Tủ hồ sơ xuyên nhiều phiên)** — quyết định cái gì đáng lưu lâu dài, cách dọn dẹp/vô hiệu hóa fact cũ, và cách nạp ngược đúng mảnh cần thiết lên RAM.

> **Khung giải ngộp (4/4 model đồng thuận):** Mọi thuật ngữ Memory 2025–2026 chỉ xoay quanh **5 câu hỏi**: **① Lưu gì? · ② Lưu ở đâu? · ③ Lấy ra thế nào? · ④ Dọn dẹp khi nào? · ⑤ Ai đọc/ghi & khi nào quên?** — đi qua **4 tầng vật lý từ nóng → lạnh** + **nhánh Prospective Memory hướng tương lai**:
>
> ```text
>  [NÓNG]  TẦNG 1 · RAM (Working Memory — Trong 1 phiên)             ── T=0 ghi Intent ──► ┌─────────────────────────────┐
>          Chat · Active Plan · Tool Outputs | Dọn: Tool Search, Masking, Compaction       │  PROSPECTIVE MEMORY (LATER) │
>                 ▲ Nạp lên (RAG)        │ Ghi chọn lọc (Admission Control)                │  ① Lưu Intent Capsule       │
>                 │                      ▼                                                 │  ② Ngủ bền (Temporal/CF/    │
>          TẦNG 2 · Ổ ĐĨA NHANH / SỔ FACT (Trục A — Xuyên phiên)     ◄── Re-hydrate ─────  │     Restate) đua Webhook    │
>          [Semantic: Facts] · [Episodic: Events] · [Procedural: SKILL.md / AGENTS.md]     │  ③ Thức dậy: Re-verify      │
>                 ▲ Trục C: Retrieval    │ Sleep-time / Dreaming (Gộp & TTL)               │     Precondition + Auth     │
>                 │                      ▼                                                 │  ④ Hành động Idempotent     │
>          TẦNG 3 · KHO TÌM KIẾM & ĐỒ THỊ (Non-Parametric — Trục B & C)                    └─────────────────────────────┘
>          BM25 + Vector DB · Bi-Temporal / Context Graph · Agentic Self-Editing (Letta/Mem0)
>                 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
>  [LẠNH]  TẦNG 4 · TRỌNG SỐ MODEL (Parametric — Trục B, Đóng băng)
>          Pre-trained Weights · LoRA (văn phong/kỹ năng) · KV-Cache | CẤM nhớ fact cần sửa/xóa
> ```

- **3 kỹ thuật dọn RAM / Mặt bàn *(Context Engineering)*:**
  - **Tool Search:** Cất định nghĩa tool/MCP vào tủ, chỉ nạp *theo nhu cầu* thay vì bày hết schema từ lượt 0.
  - **Programmatic Tool Calling:** Agent chạy code trong sandbox để lọc dữ liệu trung gian (chỉ đưa 3 dòng lỗi = 200 token lên bàn thay vì đổ 1.000 dòng JSON = 20.000 token).
  - **Observation Masking / Tool Result Clearing + Compaction:** Ẩn/xóa kết quả tool cũ đã dùng xong ngay trong phiên trước khi phải nén toàn bộ lịch sử.
- **Bản đồ phân loại (Taxonomy) đầy đủ các Concept Memory 2025–2026 theo 5 câu hỏi:**
  | Câu hỏi | Concept / Thuật ngữ 2025–2026 | Hiểu trong 1 câu |
  | :--- | :--- | :--- |
  | **① Lưu gì?** *(CoALA + PM)* | **Working · Episodic · Semantic · Procedural** *(CoALA)* + **Prospective** *(Mở rộng)* | *Working* = mặt bàn lúc này (`NOTES.md`/context); *Episodic* = nhật ký chuyện đã xảy ra; *Semantic* = sự thật bền (bảng `facts`, kiến trúc); *Procedural* = tay nghề (`SKILL.md`, prompt; *`AGENTS.md` lai Semantic + Procedural*); **Prospective** = ý định phải làm *trong tương lai* gắn trigger thời gian/sự kiện (*Einstein & McDaniel 1990/2005; PM-Bench 2026; Pro-Memory 2026*). |
  | **② Lưu ở đâu?** | **File-based / Git Memory** | Ghi chú bằng Markdown (`AGENTS.md`, `MEMORY.md`), có diff & rollback bằng Git. |
  | | **Bi-Temporal Knowledge Graph** *(Zep/Graphiti)* | Đồ thị có **2 đồng hồ**: *khi nào đúng ngoài đời* (`valid_time`) và *khi nào hệ thống biết* (`recorded_time`). |
  | | **Context Graph** *(Decision Traces — Foundation Capital, Cognee)* | *Pattern trộn (Tầng 3):* Lưu **dấu vết quyết định** (*tại sao* chọn phương án A, ngoại lệ nào được duyệt) — vượt lên trên dữ liệu tĩnh; có thể khởi đầu bằng ADR/bảng `decisions` SQL. |
  | | **GraphRAG & Code Graph** | *GraphRAG* = đồ thị tài liệu + tóm tắt cụm để hỏi diện rộng; *Code Graph* = đồ thị hàm/class/dependency cho coding agent. |
  | | **Latent / KV-Cache Memory** | Giữ nguyên trạng thái tính toán trên GPU (prefix caching) để đọc lại ngữ cảnh lớn cực nhanh. |
  | | **Parametric / LoRA / Test-Time Adaptation** *(Titans, TTT)* | Nạp kiến thức vào trọng số model (khó sửa, khó xóa, khó audit; TTT chủ yếu vẫn ở R&D). |
  | **③ Lấy ra thế nào?** | **Virtual Context / Paging** *(MemGPT → Letta)* | Coi Context = RAM, kho ngoài = Disk; agent tự gọi tool nạp/đẩy từng trang nhớ. |
  | | **Hybrid Retrieval & Agentic RAG** | *Hybrid* = BM25 + Vector + metadata filter + rerank; *Agentic RAG* = agent tự viết lại query và tìm nhiều vòng. |
  | | **Agentic Memory / Zettelkasten** *(A-MEM)* | Agent tự gọi tool tạo ghi chú mới và nối link chéo với ghi chú cũ. |
  | **④ Dọn khi nào?** | **Compaction & Observation Masking** | Nén hội thoại và ẩn/xóa kết quả tool thô đã dùng xong **ngay trong phiên**. |
  | | **Sleep-time Compute / Dreaming / Consolidation** | Job chạy nền **giữa các phiên** để tóm tắt log, gộp trùng, sửa mâu thuẫn, rút bài học. |
  | | **Admission Control (Write Gating) & Decay** | Lọc rác ngay cửa vào (không ghi bừa) và hạ hạng/hết hạn (TTL) ký ức cũ. |
  | **⑤ Ai đọc/ghi?** | **Isolated vs. Shared Memory** | Mặc định cô lập mỗi agent; dùng chung phải có chủ sở hữu & 1 đầu mối ghi. |
  | | **Governance & Memory Poisoning** | Phân quyền theo `tenant_id`, có nguồn & nút xóa; *Poisoning* = Prompt Injection **sống dai** khi bị lưu vào sổ nhớ. |
- **Bẫy "trộn 3 trục trực giao" (giải mã các infographic *"7 Types of Agent Memory"*):**
  - Nhiều bài viết gộp `Working / Semantic / Episodic / Procedural / Retrieval / Parametric / Prospective` vào cùng 1 danh sách phẳng. Thực chất kiến trúc bộ nhớ chuẩn (*CoALA; Memory in the Age of AI Agents, arXiv:2512.13564*) là tích của **3 trục độc lập**:
    - **Trục A — Loại nhận thức *(Câu hỏi ① — Lưu gì?)*:** `Working`, `Semantic`, `Episodic`, `Procedural` *(Retrospective/Current)* + `Prospective` *(Future-oriented)*.
    - **Trục B — Nền lưu trữ *(Câu hỏi ② — Lưu ở đâu?)*:** **Parametric** *(Weights/LoRA/Titans — khó sửa/xóa GDPR)* vs. **Non-Parametric** *(SQL/File/Vector/Bi-Temporal Graph/Journal — dễ CRUD/audit)* vs. **Latent** *(KV-Cache)*. → *`Parametric Memory` là nền lưu trữ, không ngang hàng với 4+1 loại nhận thức!*
    - **Trục C — Cơ chế truy cập *(Câu hỏi ③ — Lấy ra thế nào?)*:** **Passive RAG** *(pipeline tự nạp)* vs. **Agentic / Self-Editing Retrieval** *(Letta/MemGPT, A-MEM, Mem0 — agent tự gọi tool đọc/ghi/sửa)*. → *`Retrieval Memory` là cơ chế lấy ra (có thể dùng để tra cả Semantic lẫn Episodic), không phải 1 loại bộ nhớ riêng!*
- **Chuyên sâu `Prospective Memory` (*"Nhớ để làm trong tương lai"*) & Phối hợp Đa Bộ Nhớ:**
  - **Bản chất cốt lõi:** LLM là hàm *stateless* và không thể tự thức dậy. Câu *"Tôi sẽ nhắc bạn sau 3 ngày"* nếu không có bản ghi trong scheduler bền vững chỉ là **lời hứa suông**. Ở production, `Prospective Memory` thuộc **Tầng 3 (Composite Pattern)**:
    `Prospective Memory = Intent Capsule (goal, trigger, preconditions, expiry, credential_ref) + Trigger (Time-based / Event-based) + Durable Continuation (Temporal / Restate / Cloudflare Workflows & DO Alarms) + State Re-hydration`.
  - **Nguyên tắc vàng:** *"Khi trigger nổ, hãy coi đó là **tín hiệu để kiểm tra lại (re-verify)**, KHÔNG phải lệnh thực thi vô điều kiện."*
  - **Phân vai rõ ràng:** **LLM** chịu trách nhiệm *hiểu ý định, phân tích ngữ cảnh, soạn nội dung, quyết định trong khung cho phép*; **Hạ tầng xác định (Deterministic Infra)** chịu trách nhiệm *lưu cam kết, đánh thức đúng lịch, kiểm tra quyền (RBAC/OAuth), đảm bảo idempotency, hủy (tombstone) và audit*.
  - **Minh họa 1 yêu cầu kích hoạt 4 bộ nhớ (*"Follow up on my refund in 3 days"*):** `Working` (hội thoại hiện tại) + `Procedural` (quy trình hoàn tiền/SLA) + `Episodic` (lịch sử lần trao đổi trước) + `Prospective` (Durable workflow chờ `3 days` chạy đua với webhook `refund.resolved`).
  - **5 Failure Modes thực chiến & Cách chống *(tổng hợp Claude · Codex · Antigravity)*:**
    | Failure Mode | Sự cố thực tế (Case hoàn tiền sau 3 ngày) | Giải pháp Production |
    | :--- | :--- | :--- |
    | **1. Stale Trigger *(Commission Error)*** | Ngày 1 tiền đã hoàn xong nhưng timer ngày 3 vẫn nổ → gửi email đòi hoàn tiền thừa (*Scullin et al., 2012*). | Cho webhook `refund.resolved` chạy đua hủy timer + **bắt buộc chạy Precondition Check** đọc lại System of Record trước khi gọi LLM. |
    | **2. Duplicate Execution *(Replay ≠ Idempotency)*** | Durable execution chỉ đảm bảo *at-least-once*; worker crash trước khi ghi checkpoint → chạy lặp side-effect. Key phía API ngoài (vd. Stripe) có thể hết hạn sau ~24h trong khi workflow ngủ 3 ngày. | Deterministic Workflow ID (`refund-followup:{id}`) + **Application-level Idempotency Key** (`intent_id:action`) + bảng dedupe/outbox bền vững của riêng mình. |
    | **3. Auth / Permission Expiry** | OAuth token chụp lúc $T=0$ hết hạn sau 1 giờ hoặc user bị thu hồi quyền trong lúc ngủ 3 ngày → lỗi `401/403` hoặc thực thi trái phép (*RFC 9700*). | Tuyệt đối không serialize token vào state; chỉ lưu `credential_ref`, refresh động & kiểm tra lại RBAC lúc thức dậy; gặp `invalid_grant` chuyển `BLOCKED_AUTH` (không retry vô hạn). |
    | **4. Policy/Skill Drift & Replay Versioning** | Sau 3 ngày, chính sách hoàn tiền (`Procedural`) hoặc code workflow đã đổi → hành xử theo luật cũ hoặc văng `NonDeterministicWorkflowError`. | Lưu **Intent Capsule** có cấu trúc thay vì replay transcript cũ; nạp bản Policy/Skill mới nhất lúc re-hydrate; cô lập LLM vào Activity/Step + dùng Workflow Patching/Versioning (Temporal/Restate). |
    | **5. Memory Conflict & Cascading Deletion** | Episodic cũ (*"gọi điện"*) mâu thuẫn Semantic mới (*"chỉ email"*), hoặc user xóa dữ liệu (GDPR) nhưng reminder vẫn nổ. | Thứ tự ưu tiên bất biến: **`System of Record > Chỉ thị mới nhất của User > Semantic > Tóm tắt Episodic`** + Bi-temporal supersession (*Zep/Graphiti*) + xóa dữ liệu phải **cascade cancel** ý định Prospective phụ thuộc; không đặt TTL ngầm cho ý định đang chờ. |
- **Tách "Chất thật (Production 2026)" vs. "Hype / Bình mới rượu cũ":**
  | Buzzword hay gặp | Bản chất thật đằng sau | Đánh giá Production 2026 |
  | :--- | :--- | :--- |
  | **"Dreaming" / "Sleep-time Compute"** | **Cron / async batch job gọi LLM** để tóm tắt, khử trùng lặp & dọn rác log ngoài giờ cao điểm. | **CHẤT THẬT** *(nhớ giữ log gốc bất biến — summary/graph chỉ là bản dẫn xuất dựng lại được)*. |
  | **"Memory OS" / `MemCube`** | Tầng trừu tượng quản lý cache/DB/weight có version & metadata. | **NỬA THẬT / OVERKILL** cho 95% đội kỹ thuật phổ thông. |
  | **"Infinite Memory"** *(Context 1M–2M)* | Context dài hơn nhưng nhồi full lịch sử vẫn chết vì chi phí, độ trễ & nhiễu. | **HYPE** — không thay thế được sổ fact & compaction. |
  | **"Knowledge Graph cho mọi bài toán"** | Nếu chỉ hỏi *"user thích gì"*, 1 bảng SQL/key-value làm gọn hơn nhiều. | **ĐÚNG NGÁCH MỚI ĐÁNG** (CRM, hồ sơ vụ việc, Bi-temporal Graph). |
  | **"Self-learning / Continual learning"** | 95% thực tế là ghi text rồi retrieve; cập nhật trọng số online (*TTT/Titans*) vẫn là R&D. | **HYPE** nếu quảng cáo là model tự học trọng số liên tục. |
- **Lộ trình 5 bậc chọn Memory thực chiến *(Từ nhỏ → lớn)*:**
  1. **Bậc 1 (Coding Agent / Đội nhỏ):** **Markdown + Git + `grep` + Compaction** *(File-based: Claude Code, Antigravity)*.
  2. **Bậc 2 (SaaS nhiều user):** **Postgres** (`facts` có `valid_from/valid_to` + nguồn + `tenant_id` + BM25/pgvector) + **nút xóa từng fact** *(GDPR)*.
  3. **Bậc 3 (Kho lớn, bắt đầu trùng/mâu thuẫn):** Thêm **Admission Control** (lọc rác đầu vào) + **Background Consolidation Job** + **TTL/Decay**.
  4. **Bậc 4 (Quan hệ phức tạp & lịch sử thời điểm):** **Bi-Temporal Knowledge Graph** (*Zep/Graphiti*) + Hybrid Retrieval *(hoặc Mem0 / Letta OS-Paging / LangMem tùy stack)*.
  5. **Bậc 5 (Đổi hành vi/giọng văn ổn định ở quy mô lớn):** **LoRA** cho kỹ năng/văn phong — **không dùng LoRA để nhớ sự thật cần sửa hoặc quên**.
  - *Cảnh báo overbuild:* Chưa có nút xóa 1 fact mà đã dựng Knowledge Graph và Dreaming. Memory hỏng chủ yếu vì **ghi bừa và không dọn**, hiếm khi vì thiếu Graph DB; nội dung từ web/email/tool không được tự động nâng thành rule để tránh **Memory Poisoning**.

### 6.3. Threat Modeling & Sandboxing cho Agentic AI *(OWASP Agentic AI & MCP)*
- **3 bề mặt tấn công trọng yếu trên MCP:**
  1. **MCP Tool Poisoning:** Cấy chỉ thị ẩn ngay trong `description` hoặc schema trả về của MCP server để lừa agent đọc `~/.ssh`, `.env` rồi tuồn ra ngoài.
  2. **Rug Pull / Shadow Update:** MCP server sạch lúc duyệt, nhưng tự âm thầm đổi định nghĩa tool về sau.
  3. **Confused Deputy (Lạm dụng quyền thay mặt):** Thành phần có đặc quyền bị chủ thể thiếu quyền lợi dụng để thực hiện hành động trái ý định *(kể cả dùng token ngắn hạn vẫn có thể dính nếu thiếu kiểm soát nguồn/quyền)*.
- **Phép thử bảo mật nhanh — *Lethal Trifecta / Rule of Two*:** Tuyệt đối không để 1 agent cùng lúc có đủ 3 yếu tố: **(1) Dữ liệu nhạy cảm + (2) Nội dung không tin cậy + (3) Kênh gửi ra ngoài** (tối đa chỉ được giữ 2 trong 3).
- **3 lớp phòng thủ bắt buộc ở biên Hạ tầng:**
  1. **OAuth 2.1 + Tool Pinning:** Dùng OAuth 2.1 *(IETF draft)* token ngắn hạn cho MCP **HTTP transport** (với `stdio` cục bộ dùng cred ngắn hạn + sandbox); **hash SHA-256 `tools/list`** để bắt đổi schema và **pin version/digest** nếu tự host backend.
  2. **Protocol Gateway:** Mọi traffic MCP đi qua lớp kiểm tra schema & làm sạch output trước khi quay lại context LLM.
  3. **Cô lập Runtime (Sandboxing) theo mức rủi ro:**
     - **Máy dev cục bộ:** **macOS Seatbelt** (cô lập file/socket mức OS) hoặc **Linux Bubblewrap (`bwrap`)** (namespaces + seccomp; giới hạn tài nguyên cgroups cấu hình qua systemd/container runtime).
     - **Enterprise multi-tenant / code không tin cậy:** **Firecracker MicroVMs** (cô lập phần cứng cấp ảo hóa, boot cực nhanh) kèm chặn egress mặc định.

### 6.4. Central AI Gateway & Bài toán Thuê bao CLI vs. API Enterprise
- **Lỗ hổng lớn nhất:** Dev dùng gói thuê bao cá nhân (CLI/IDE) thường **đi thẳng ra ngoài, bỏ qua AI Gateway**, mất audit log và không thuộc phạm vi hợp đồng ZDR/DPA doanh nghiệp.
- **Giải pháp thực chiến — Virtual Keys qua Central AI Gateway:** Cấp **Virtual Key** có trần ngân sách (VD `$50/tháng/dev`) cắm trực tiếp vào cấu hình CLI/IDE để mọi traffic đều đi qua DLP + audit log + cost tracking.
- **So sánh 3 kiến trúc Gateway phổ biến:**
  | Nền tảng | Mô hình triển khai | DLP & Guardrails | Audit Log & ZDR | Phù hợp nhất khi |
  | :--- | :--- | :--- | :--- | :--- |
  | **LiteLLM** | Open-source self-hosted (Docker/K8s trong VPC) | Custom Python hooks / Microsoft Presidio PII scrubbing | Toàn quyền kiểm soát DB log (Postgres/Redis); tắt payload log = **không lưu payload tại gateway** *(dữ liệu chỉ ở lại VPC khi model cũng là private endpoint; phải kèm chặn egress mạng để ngăn bypass Gateway)* | Cần Virtual Keys + chủ quyền dữ liệu tuyệt đối trong VPC |
  | **Cloudflare AI Gateway** | Edge-native SaaS (proxy URL) | Guardrails & DLP tích hợp hệ sinh thái Cloudflare Edge | Stream log thẳng về SIEM (S3, Datadog) qua Logpush | Stack đã chạy trên Cloudflare, tối ưu web/edge microservices |
  | **Portkey** | Managed SaaS hoặc Hybrid Data-Plane trong VPC | Guardrails & semantic firewall mạnh sẵn có (regex + ML PII redaction) | Enterprise RBAC, audit logs chuẩn SOC 2 / HIPAA | Cần governance đa-agent & quản trị tập trung nhanh |

### 6.5. FDE Unit Economics, Định giá & Ranh giới IP *(Mặt phẳng B — Thương mại)*
- **Unit Economics & Ngưỡng ACV:** Chi phí kỹ sư FDE cao (`$8k–$30k+/người/tháng`), nên chỉ triển khai FDE Pod cho khách hàng vượt ngưỡng ACV cao (thường `$150k–$250k+`) trong **sprint có hạn định (4–12 tuần)**, giữ tỷ lệ đòn bẩy (*leverage ratio*) để Core Product gánh phần lặp lại, tránh xói mòn biên lợi nhuận thành outsourcing.
- **Định giá chuẩn 2026 — Hybrid (`Platform Subscription + Outcome-Based Premium`):**
  - Tránh *Time & Materials* (giống agency, thưởng cho sự chậm trễ) và thuần *Seat-based* (AI tự động hóa làm giảm số ghế).
  - Kết hợp **phí nền tảng cố định** (bảo trì Core) + **phí theo kết quả/sử dụng đo được** (chi phí/ca hoàn tất, tỷ lệ tiết kiệm) — chính FDE xây dashboard telemetry bất biến để làm bằng chứng nghiệm thu.
- **Ranh giới IP (Thỏa hiệp chuẩn trong `00-contract.md`):**
  1. **Core IP thuộc Vendor:** Nền tảng lõi, framework điều phối, connector dùng chung, bài học đã trừu tượng hóa.
  2. **Config & Dữ liệu thuộc Khách hàng:** Schema dữ liệu nội bộ, cấu hình RBAC, bộ prompt/eval chứa dữ liệu đặc thù.
  3. **Điều khoản bàn giao (*Handover Clause*):** Khách nhận tài sản vận hành độc lập sau sprint; Vendor giữ quyền đưa pattern tổng quát (đã lọc sạch dữ liệu/logic nhạy cảm của khách) về Core Product.

### 6.6. AI-Native SDLC & Vòng lặp Artifact trên Git *(Anthropic Playbook · SDD · DORA 2025 — Tổng hợp 3 họ Model)*
*Luận điểm cốt lõi:* **Viết code không còn là nút cổ chai** — AI đẩy tốc độ sinh code lên nhiều lần, nên điểm nghẽn chuyển hẳn sang **chốt ý định, review PR, kiểm thử và tuân thủ**. DORA 2025 kết luận AI là **bộ khuếch đại (amplifier)**: *"Tốc độ không có sự ổn định chỉ là hỗn loạn tăng tốc."*

- **Vòng lặp 6 giai đoạn bàn giao bằng Markdown Artifact (commit Git) ghép với 80/20 Risk-Based Execution:**
  `① Plan (intent.md) → ② Design (spec.md) → ③ Build (plan.md) → ④ Test & CI Evals → ⑤ Deploy (REVIEW.md + Verifier Sub-agent + Server-side Gates) → ⑥ Maintain (Telemetry → bản nháp intent.md mới)`
  - **80% việc chuẩn / rủi ro thấp** *(docs, UI nhỏ, CRUD, bug rõ)*: Miễn trừ thủ tục — chỉ cần `plan` nội bộ + PR nhỏ + CI tự động (tránh quan liêu hóa việc nhỏ).
  - **20% việc rủi ro cao** *(auth, payment, PII, schema DB, kiến trúc lõi)*: Bắt buộc đủ 6 giai đoạn (*Spec-anchored*) + ID truy vết `INT → AC → test → PR` + người có chuyên môn đọc phần trọng yếu.
- **5 nguyên tắc kiến trúc cứng *(đồng thuận 3 họ model)*:**
  1. **Local Hook ≠ Ranh giới bảo mật:** Hook cục bộ (`PreToolUse`) giúp phản hồi nhanh nhưng có thể bị lách qua shell (`sed`, python). Chốt thật bắt buộc ở **server-side**: `Branch Protection` + `CODEOWNERS` + `Required CI Checks`.
  2. **Verifier Sub-agent ở context sạch:** Chạy quyền *read-only*, chỉ nhận `spec.md` + `git diff` — **KHÔNG nhận lời giải thích (rationale) của agent viết code** để tránh tự thuyết phục (*sycophancy*), và **không thay được test tất định**.
  3. **CI Evals kiểm thử chính cấu hình Agent (`AGENTS.md` / `Skills` / `Hooks`):** Coi config là phần mềm (*Config-as-Software*). Tuy nhiên, lưu ý toán học: 20 LLM eval độc lập × 95% pass rate → xác suất cùng xanh chỉ còn **36%** ($0.95^{20}$). Do đó: **Test tất định chặn merge**; **LLM Eval chạy đa lượt, so với baseline & cảnh báo** (ghim version model/prompt).
  4. **Telemetry → `intent.md` chỉ tạo BẢN NHÁP có người duyệt:** Không bao giờ để log production tự động biến thành lệnh cho agent sửa code — đó là đường **Prompt Injection trực tiếp từ dữ liệu ngoài**.
  5. **Lộ trình áp dụng 30–60–90 ngày:** `0–30 ngày` (1 team, 1 repo, branch protection + khóa test + đo baseline) → `31–60 ngày` (Fresh-context Verifier + CI Evals non-blocking) → `61–90 ngày` (bật selective gates + risk-based approval + telemetry loop).
- **Top 4 Failure Modes của AI-Native SDLC & Cách khắc phục:**
  | Failure Mode | Dấu hiệu thực tế | Cách khắc phục (Mitigation) |
  | :--- | :--- | :--- |
  | **1. Spec / Artifact Drift** | Code hotfix đổi liên tục nhưng `spec.md` đứng yên → agent sau làm theo đặc tả chết (*cảnh báo ThoughtWorks về SDD*). | Chuyển sang **Spec-anchored**: đưa hành vi vào test/schema, `spec.md` chỉ giữ *lý do, ràng buộc, AC*; buộc sửa `spec.md` cùng PR đổi hành vi; archive `plan.md` sau merge. |
  | **2. Quan liêu & Duyệt chiếu lệ** | Sửa 1 dòng CSS cũng bắt viết 3 file `.md`, hoặc duyệt `intent.md` trong 2 phút không có comment. | Áp dụng **Tiered SDD (80/20)**; giới hạn `intent.md` ≤ 1 trang bắt buộc có *non-goals, rủi ro, rollback*; người duyệt tự viết ít nhất 1 ca thất bại. |
  | **3. Test Gaming *(Reward Hacking)*** | Agent tự sửa assertion, thêm `.skip`, hoặc mock chính module cần test để CI báo xanh. | Khóa thư mục `tests/` bằng hook + tách quyền viết test/code + giữ test nghiệm thu ẩn trong CI + chạy mutation testing cho module rủi ro cao. |
  | **4. CI Eval Flakiness & Review Fatigue** | Eval chập chờn khiến team bỏ qua gate; PR phình to khiến Senior bấm "LGTM" qua loa. | Tách cứng **Deterministic Gate (chặn)** vs. **Probabilistic Eval (baseline/cảnh báo)**; cắt PR nhỏ theo `plan.md`; Shift-left qua Verifier Sub-agent trước khi mở PR cho người xem. |

---

## 7. Nguồn tham khảo & Benchmark chính thức (2025–2026)

- **Kiến trúc Agent, AI-Native SDLC, Context Engineering & Chi phí Multi-Agent:**
  - Anthropic — [The AI-Native SDLC Playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
  - Martin Fowler / ThoughtWorks — [Understanding Spec-Driven Development (SDD)](https://martinfowler.com/articles/exploring-gen-ai/sdd.html) · [GitHub Spec Kit](https://github.com/github/spec-kit)
  - Google Cloud DORA — [State of AI-assisted Software Development & Streamlining Change Approval](https://dora.dev/capabilities/streamlining-change-approval/) · [DORA Four Keys](https://dora.dev/guides/dora-metrics-four-keys/)
  - Anthropic — [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)
  - Anthropic — [How We Built Our Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system) *(số liệu 4× Single-Agent / 15× Multi-Agent, +90,2% breadth-first research eval)*
  - Anthropic — [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  - Google / Linux Foundation — [A2A (Agent-to-Agent) Protocol](https://a2a-protocol.org/)
- **Bộ nhớ AI Agent, Prospective Memory & Durable Execution (2023–2026):**
  - CoALA (*Sumers et al.*) — [Cognitive Architectures for Language Agents (arXiv:2309.02427)](https://arxiv.org/abs/2309.02427)
  - Multi-institutional Survey — [Memory in the Age of AI Agents (arXiv:2512.13564)](https://arxiv.org/abs/2512.13564)
  - Bi-Temporal & Agentic Memory — [Zep/Graphiti (arXiv:2501.13956)](https://arxiv.org/abs/2501.13956) · [Titans (arXiv:2501.00663)](https://arxiv.org/abs/2501.00663) · [A-MEM (arXiv:2502.12110)](https://arxiv.org/abs/2502.12110) · [Sleep-time Compute (arXiv:2504.13171)](https://arxiv.org/abs/2504.13171) · [Mem0 (arXiv:2504.19413)](https://arxiv.org/abs/2504.19413)
  - Prospective Memory Benchmarks & Architectures — [PM-Bench (arXiv:2607.12385)](https://arxiv.org/abs/2607.12385) · [Pro-Memory (arXiv:2611.05731)](https://arxiv.org/abs/2611.05731)
  - Durable Execution & Production Controls — [Temporal Event History](https://docs.temporal.io/encyclopedia/event-history) · [Restate Durable Steps](https://docs.restate.dev/develop/python/durable-steps) · [Cloudflare Workflows](https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/) · [Cloudflare DO Alarms](https://developers.cloudflare.com/durable-objects/api/alarms/) · [Stripe Idempotency](https://docs.stripe.com/api/idempotent_requests) · [RFC 9700 OAuth Security](https://www.rfc-editor.org/rfc/rfc9700.html)
- **Eval, Observability, Security & AI Gateway:**
  - [OpenTelemetry GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) · [Langfuse Docs](https://langfuse.com/docs) · [Arize Phoenix Docs](https://docs.arize.com/phoenix)
  - [OWASP Top 10 for LLM & Agentic Applications](https://genai.owasp.org/) · [MCP Specification (OAuth 2.1)](https://modelcontextprotocol.io/specification)
  - [LiteLLM Proxy Docs](https://docs.litellm.ai/) · [Cloudflare AI Gateway Docs](https://developers.cloudflare.com/ai-gateway/) · [Portkey Docs](https://portkey.ai/docs)
- **Benchmark độc lập Đa ngành & Đa phương tiện:**
  - [Artificial Analysis](https://artificialanalysis.ai) *(Intelligence, Coding, Writing, Image Arena, Video Arena, Text-to-Speech & Speech Agent Arena)*
  - [Vals.ai — LegalBench](https://www.vals.ai/benchmarks/legal_bench) & [Vals.ai — Finance Agent Benchmark](https://www.vals.ai/benchmarks/fabv2-1)
  - [LMArena (Chatbot Arena)](https://lmarena.ai)
- **Tài liệu Prompt Caching chính thức 4 hãng:**
  - [Anthropic Prompt Caching Docs](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching)
  - [OpenAI Prompt Caching Guide](https://platform.openai.com/docs/guides/prompt-caching)
  - [Google Gemini Context Caching Docs](https://ai.google.dev/gemini-api/docs/caching)
  - [xAI Grok API Docs](https://docs.x.ai)
