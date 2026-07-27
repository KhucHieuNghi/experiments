# Nền tảng AI-Native Engineering

> **Trạng thái:** Foundation document — dùng làm baseline cho deep research, RFC và pilot
>
> **Phiên bản:** 1.0
>
> **Cập nhật:** 28/07/2026
>
> **Đối tượng:** Product, Engineering, Architecture, QA, Platform/SRE, Security, FinOps và đối tác triển khai AI harness

## Tóm tắt điều hành

Một tổ chức AI-native không phải là nơi “AI viết code nhanh hơn”. Đó là một hệ thống kỹ thuật và vận hành trong đó:

1. Ý định sản phẩm, quyết định và bằng chứng đều trở thành **artifact** có thể đọc, kiểm tra và truy vết.
2. Agent dùng **document** để hiểu bối cảnh, nhưng chỉ dùng **spec đã được phê duyệt** để được phép thay đổi hành vi sản phẩm.
3. Inline, agent, subagent, skill và dispatch được đặt đúng tầng kiến trúc thay vì bị xem là các từ đồng nghĩa.
4. AI có thể đề xuất, thực hiện trong phạm vi được cấp quyền, review và phát hiện rủi ro; AI **không** là authority phê duyệt merge, release hay chấp nhận residual risk.
5. Verification diễn ra xuyên suốt: shift-left để phát hiện sai intent sớm, shift-right để kiểm chứng bằng code và runtime evidence.
6. Shared usage chỉ an toàn khi phần dùng chung là **control plane có versioned policy**; dữ liệu mutable như memory, session và execution state phải được cô lập theo scope và quyền.

Mục tiêu của tài liệu không phải chọn một vendor hay một framework. Mục tiêu là tạo ngôn ngữ chung, các boundary và giả thuyết kiểm chứng được trước khi đầu tư sâu vào platform, workflow hoặc agent fleet.

---

## 1. Phạm vi và nguyên tắc

### 1.1. Phạm vi

Tài liệu này định nghĩa:

- Taxonomy artifact cho feature delivery và codebase reasoning.
- Taxonomy execution cho AI-assisted/agentic work.
- Chính sách routing: inline hay delegated execution, model/tool/permission nào được dùng.
- Cấu trúc AI review và verification nhiều lớp.
- Kiến trúc governance tối thiểu cho một AI harness dùng chung.
- Câu hỏi, hypothesis và acceptance criteria phục vụ deep research/POC.

Tài liệu **không** thay thế threat model, security standard, data classification policy, SDLC, API specification hay quyết định kiến trúc của từng sản phẩm.

### 1.2. Nguyên tắc chuẩn

| Nguyên tắc | Ý nghĩa vận hành |
|---|---|
| Artifact-first | Không để requirement, assumption, decision hay evidence chỉ tồn tại trong chat. |
| Spec authorizes change | Document cung cấp context; spec đã approved xác định thay đổi được phép. |
| Code proves current state | Code, config và runtime evidence mô tả thực tế hiện tại; chúng không tự động phủ quyết spec mới. |
| Least privilege | Agent, tool và memory chỉ nhận quyền/dữ liệu tối thiểu cần cho task. |
| Deterministic enforcement | Authorization, schema validation, quota và approval phải do code/policy engine cưỡng chế; không giao cho LLM “tự nhớ”. |
| Evidence over assertion | “AI says it passed” không là bằng chứng. Build/test/log/trace/review record mới là evidence. |
| Human accountable | Con người hoặc policy-as-code có thẩm quyền cuối cho merge, release, exception và risk acceptance. |
| Fail safely | Với dữ liệu hoặc hành động nhạy cảm, guardrail/authorization failure phải có hành vi được định nghĩa rõ, thường là fail-closed. |
| Reversible by design | Memory, policy và execution cần provenance, versioning, revoke/delete/rollback khi khả thi. |

### 1.3. Quy ước từ ngữ

- **MUST / phải:** yêu cầu bắt buộc cho phạm vi áp dụng.
- **SHOULD / nên:** mặc định khuyến nghị; ngoại lệ cần nêu lý do.
- **MAY / có thể:** lựa chọn phù hợp ngữ cảnh.
- **Authority:** người hoặc policy engine có quyền ra quyết định có hiệu lực.
- **Evidence:** kết quả kiểm chứng có thể truy vết, không phải nhận định không có nguồn.

---

## 2. Artifact taxonomy: Document, Spec và các lớp còn lại

### 2.1. Định nghĩa cốt lõi

> **Document** cung cấp context, giải thích, lịch sử hoặc knowledge vận hành. Nó có thể định hướng implementation, nhưng tự nó không cấp quyền thay đổi hành vi sản phẩm.
>
> **Spec** xác định behavior, interface, constraint hoặc acceptance criterion mong muốn. Khi đã approved, nó là căn cứ chính để implement và verify một thay đổi.

Mọi spec là document; không phải mọi document là spec.

| Artifact | Câu hỏi mà agent/human dùng nó để trả lời | Ví dụ | Authority mặc định |
|---|---|---|---|
| Document | Hệ thống là gì, vì sao có thiết kế này, đang vận hành ra sao? | README, architecture overview, ADR, runbook, postmortem | Context, không tự authorize change |
| Spec | Cần thay đổi gì, không làm gì, thế nào là đúng? | Approved RFC, API contract, UX flow, ticket có AC | Intended behavior |
| Code/config | Hệ thống đang thực sự làm gì? | Source, feature flag, IAM policy, deployment manifest | Current behavior |
| Test | Hành vi nào đang được thực thi/được bảo vệ? | Unit, integration, contract, e2e test | Evidence về current behavior |
| Plan | Sẽ đi từ current state đến target state như thế nào? | Implementation plan, migration plan | Proposal, cần review phù hợp |
| Decision | Lựa chọn nào đã được authority chấp nhận và tại sao? | ADR, exception approval, rollout go/no-go | Governance record |
| Evidence | Có lý do kiểm chứng được để tin một claim? | CI result, screenshot, trace, staging metric | Verification record |

### 2.2. Cách nhận diện một implementation-ready spec

Một feature ticket chỉ được gọi là implementation-ready spec khi nó có đủ:

1. **Goal/outcome:** giá trị hoặc kết quả người dùng/business cần đạt.
2. **Scope:** flow, component, API, data boundary nằm trong thay đổi.
3. **Non-goals:** phần cố ý không thay đổi.
4. **Behavior:** happy path, error state, edge case và state transition liên quan.
5. **Contracts:** API/schema, permission, UX/design, compatibility hoặc migration constraint.
6. **Acceptance criteria:** pass/fail có thể kiểm chứng.
7. **Sources of truth:** link/ID tới design, contract, policy hoặc decision liên quan.
8. **Approval status và owner:** ai có quyền xác nhận intent.

Nếu thiếu các mục trên, agent phải phân loại ticket là **request requiring specification** hoặc **partial spec**, không được diễn giải thành quyền tự quyết product behavior.

### 2.3. Example: document khác spec

| Nội dung | Phân loại | Vì sao |
|---|---|---|
| “Checkout thường kiểm tra tồn kho trước khi thanh toán.” | Document | Mô tả tổng quát, không xác định trigger/API/error state. |
| “Khi nhấn Continue ở Step 1, gọi batch availability API. Nếu `422 Insufficient Tickets`, giữ Step 1, hiển thị lỗi X và xử lý cart theo rule Y.” | Spec | Có event, expected behavior, error contract và criteria kiểm chứng. |
| “`BuyPage.tsx` hiện chuyển thẳng Step 2.” | Code observation | Current state, không nói target state phải là gì. |
| “Test hiện mong Step 2 mở sau click.” | Current test behavior | Có thể là test đúng, legacy behavior hoặc test đang khóa bug. |

### 2.4. Hierarchy khi nguồn mâu thuẫn

Thứ tự ưu tiên mặc định cho **intended change**:

```text
Approved current feature spec / explicit acceptance criteria
  > approved API, UX, security or compliance contract
  > platform constraints and policy-as-code
  > production code, deployed config, executable tests
  > architecture documents, ADRs, runbooks
  > README, comments, old tickets, meeting notes
  > agent inference
```

Điều này không cho phép agent bỏ qua security/compliance hoặc runtime constraint. Nó nói rằng: khi spec mới mâu thuẫn current code, đó có thể chính là thay đổi cần làm. Khi **hai authority sources cùng cấp mâu thuẫn**, agent phải tạo conflict artifact và escalates tới owner thay vì tự chọn.

### 2.5. Source map bắt buộc trước implementation

Agent hoặc developer lập source map ngắn:

```text
Intent / target behavior:       <approved spec IDs>
Current behavior:               <source paths, config, deployed/runtime evidence>
Context / rationale:            <docs, ADRs, prior decisions>
Constraints:                    <security, platform, compatibility>
Unknowns and conflicts:         <explicit list>
Implementation proposal:        <plan; not a source of truth>
Verification mapping:           <AC -> test/evidence>
```

---

## 3. Execution taxonomy: các khái niệm nằm ở tầng nào

Các khái niệm dưới đây liên quan nhau, nhưng không cùng abstraction layer.

```mermaid
flowchart TD
    U["User giao outcome"] --> UX{"Product interaction model"}
    UX --> F["Run here / foreground session"]
    UX --> D["Dispatch / background or remote session"]
    F --> O["Runtime orchestrator"]
    D --> O
    O --> A["Main agent: accountable owner"]
    A --> I["Inline model call or tool step"]
    A --> S["Subagent: delegated isolated worker"]
    R["Skill / workflow recipe"] -. "guides routing, tools, checks" .-> A
    P["Policy + permissions + budget"] -. "constrains" .-> O
```

### 3.1. Product UX layer

| Khái niệm | Bản chất | Người dùng thấy gì? |
|---|---|---|
| Run here / foreground | Làm trong session hiện tại | Có thể theo dõi, steer, trả lời approval prompt. |
| Dispatch / background assignment | Giao outcome để hệ thống tạo/chọn session phù hợp và báo kết quả | Theo dõi ở mức task/outcome, không nhất thiết thấy từng bước. |

**Dispatch không phải subagent.** Nó là mô hình giao việc ở tầng sản phẩm. Một dispatch task có thể dùng một agent, nhiều session, không subagent nào, hoặc nhiều worker bên trong. Managed product có thể giới hạn model, tool và lifecycle khác runtime API/SDK.

### 3.2. Runtime primitive layer

| Khái niệm | Định nghĩa | Trách nhiệm |
|---|---|---|
| Inline generation | Một model call hoặc tool step trực tiếp trong current control flow; không tạo worker độc lập. | Việc nhỏ, output rõ, latency thấp. |
| Agent | LLM được cấu hình bằng instructions, tools và runtime behavior; điều phối loop, state, guardrail, handoff hoặc structured output. | Chịu trách nhiệm kết quả workflow. |
| Subagent | Worker chuyên biệt được delegate một nhánh công việc, thường có context/instructions/tools/permissions/model riêng. | Trả kết quả hoặc artifact bounded cho main agent. |
| Agent-as-tool / manager pattern | Main agent gọi specialist như tool nhưng vẫn giữ quyền điều phối và trả lời cuối. | Synthesis tập trung, shared guardrail. |
| Handoff | Quyền xử lý cuộc hội thoại chuyển sang specialist. | Triage/routing khi specialist cần trực tiếp sở hữu bước tiếp theo. |

### 3.3. Skill / routing layer

A **skill** là reusable knowledge, instruction hoặc workflow recipe. Skill không tự là một worker và không tự có authority.

Skill có thể encode:

- Trigger/eligibility: loại task nào áp dụng.
- Phân loại inline/delegate/require-human.
- Subagent role, allowed tools, permission mode và budget.
- Required artifacts, verification steps, stop conditions.
- Evaluation cases cho chất lượng routing và output.

Skill chỉ đáng tin như policy và eval đi kèm. “Prompt nói hãy chọn subagent đúng” không phải scheduler hay authorization mechanism.

### 3.4. So sánh vận hành

| Tiêu chí | Inline | Main agent | Subagent |
|---|---|---|---|
| Context | Dùng context chính | Duy trì task state chính | Tách/bounded context; trả summary/artifact |
| Latency | Thấp | Trung bình đến cao do tool loop | Có overhead khởi tạo; có lợi nếu chạy song song |
| Chi phí | Thường thấp nhất | Theo số turn/tool/context | Cao hơn mỗi worker, cần budget riêng |
| Phù hợp | Extract, classify, rewrite, structured transform nhỏ | End-to-end task có ownership | Research/log/test/review độc lập, high-volume output |
| Tool/permission | Theo request/current session | Có guardrail và orchestration | Có thể giới hạn chặt theo role |
| Rủi ro | Context pollution, overuse cho task lớn | Blast radius nếu scope quá rộng | Context mismatch, duplication, faulty synthesis |

---

## 4. Routing policy: chọn đường chạy có kiểm soát

### 4.1. Rule of thumb

| Chọn | Khi nào |
|---|---|
| Inline | Output nhỏ/structured, không cần long-lived state, không cần tool loop hoặc independent review. |
| Main agent | Cần một owner đọc source map, điều phối tools, tổng hợp evidence và chịu trách nhiệm final handoff. |
| Subagent | Nhánh độc lập, verbose output, chuyên môn riêng, tool/permission boundary riêng, hoặc có thể chạy song song. |
| Background/dispatch | Outcome lớn hoặc lâu; người dùng không cần steer từng bước, và platform có lifecycle/approval phù hợp. |
| Human escalation | Spec conflict, missing authority, sensitive action, residual risk vượt ngưỡng, hoặc evidence không đủ. |

### 4.2. Decision matrix

| Tín hiệu | Hướng xử lý mặc định |
|---|---|
| ≤ 1 file / transformation deterministic / no tools | Inline |
| Cần đọc nhiều nguồn nhưng kết luận ngắn | Research subagent |
| Cần kiểm tra nhiều giả thuyết độc lập | N subagents song song, main agent synthesizes |
| Cần code + test + verify theo cùng mental model | Main agent, có thể subagent cho test/log review |
| Tool ghi dữ liệu, gửi message, deploy hoặc thay đổi quyền | Main agent + policy gate + human approval theo matrix |
| Unclear/contradictory spec | Không implement; create clarification/conflict artifact |
| Có secret/regulated data | Chỉ agent/model/tool đã được approved cho classification đó |

### 4.3. Boundary cho delegation

Mỗi delegation phải có:

- Task outcome, scope và non-goals.
- Input artifacts/version được phép dùng.
- Tool allowlist, data classification và permission mode.
- Time/token/cost budget và stop condition.
- Required output schema: findings, evidence, uncertainty, recommendation.
- Quy tắc không được mutate hoặc phạm vi file/resource được phép mutate.

Main agent không được coi output subagent là sự thật chưa kiểm chứng. Nó phải preserve provenance và validate claim quan trọng trước synthesis/final action.

### 4.4. Model routing policy

Main agent dùng model A và subagent dùng model B là hợp lệ nếu platform và organizational policy cho phép. Lựa chọn phải dựa trên capability, sensitivity, latency, cost và eval result — không chỉ dựa theo “model lớn hơn tốt hơn”.

| Loại công việc | Hướng model | Guardrail cần thêm |
|---|---|---|
| Classification/routing đơn giản | Model nhỏ/nhanh | Structured output + deterministic validation |
| Codebase research dài | Model đủ mạnh cho retrieval/synthesis | Citation/evidence requirement |
| Security/release decision support | Model mạnh + independent verifier | Human decision; threat model and policy checks |
| Sensitive data | Model/provider đã được approved | Data routing/DLP/residency enforcement |
| High-impact tool action | Không tự động nâng authority theo model | Tool broker + approval matrix |

Model khác không thay đổi quyền. Capability selection và authorization là hai policy độc lập.

---

## 5. AI-native feature delivery protocol

```mermaid
flowchart LR
    T["Ticket / request"] --> C["Classify: idea, document, partial spec, ready spec"]
    C -->|"not ready"| G["Gap / clarification artifact"]
    C -->|"ready"| M["Source map + mental model"]
    M --> P["Bounded implementation plan"]
    P --> X["Execute via routing policy"]
    X --> V["Verify AC, diff, tests, runtime"]
    V --> R["Human/policy decision gate"]
    R -->|"approved"| D["Deploy / observe / rollback-ready"]
    R -->|"needs work"| P
```

### 5.1. Phase 0 — intake và specification gate

Agent phân loại input:

- **Idea:** yêu cầu outcome nhưng chưa có behavior/constraint rõ; output là questions/options/discovery.
- **Document-level request:** cần phân tích hoặc ghi chép, không authorize change.
- **Partial spec:** có goal nhưng thiếu edge cases/contracts/AC; output là gap analysis và assumptions requiring approval.
- **Implementation-ready spec:** được phép lập kế hoạch và thực hiện trong scope.

### 5.2. Phase 1 — mental model và stack diff

Trước code, tạo artifact:

- Actors, user journey, state transitions và domain terms.
- Components/data/API/auth/infra/observability bị ảnh hưởng.
- Current behavior versus intended behavior.
- Dependencies, compatibility, migration và rollback.
- Risk classification: data, security, operational, financial, UX.

**Stack diff** trả lời: thay đổi có chạm frontend, backend, data, auth, queues, infra, monitoring, documentation hay support runbook không? Không cần mọi task đều chạm mọi tầng; artifact phải nói rõ tầng nào đã được xem xét và vì sao out-of-scope.

### 5.3. Phase 2 — plan

Plan là proposal có traceability từ each step tới spec/source/evidence. Mỗi bước cần nêu:

- File/system boundary.
- Expected behavior thay đổi.
- Migration/backward compatibility.
- Test/evidence tương ứng.
- Rollback hoặc stop behavior nếu liên quan.

### 5.4. Phase 3 — execute

Agent thực hiện chỉ trong approved scope. Nếu phát hiện assumption mới, destructive action, contract conflict hoặc external effect ngoài scope, agent phải dừng/hỏi/escalate thay vì “làm luôn cho tiện”.

### 5.5. Phase 4 — verify và handoff

Handoff không chỉ là narrative. Nó gồm:

- Spec/AC coverage matrix.
- Changed files/resources và lý do.
- Commands/tests/evidence đã chạy; phân biệt pass với chưa chạy.
- Known limitations, non-covered risk và external blockers.
- Rollback/next safe step khi tác động production.

---

## 6. AI review là hệ thống verification nhiều lớp

### 6.1. Mental model: shift-left và shift-right

```text
Shift-left                                      Decision gate                Shift-right
Intent → Spec → Mental model → Stack diff →     Human/policy authority  →    Code → CI → staging → runtime
Risk, assumptions, review plan                  (AI does not approve)        logs, metrics, rollback signals
```

| Lớp | Câu hỏi | Evidence mong đợi |
|---|---|---|
| Verify spec | Requirement có rõ, đủ, testable và authorized không? | Spec completeness/gap artifact, approval record |
| Verify mental model | Team/agent hiểu domain, state và boundaries đúng không? | Model/flow/assumption artifact |
| Verify stack diff | Đã phát hiện các layer bị ảnh hưởng chưa? | Impact map + out-of-scope rationale |
| Verify implementation | Diff có thực hiện đúng intended behavior không? | Review findings, static checks, tests |
| Verify runtime | Code có chạy và an toàn trong environment thật không? | CI, staging, traces, logs, metrics |
| Verify verifier | Test/rule/reviewer có đo đúng claim và không bị stale/bypass không? | Negative tests, calibration/eval, versioned rule |

### 6.2. Quy tắc quyết định

1. **AI pass không đồng nghĩa PR pass.** AI chỉ là một signal/evidence contributor.
2. **AI fail phải được triage.** Một finding không bị bỏ qua im lặng: classify true positive, false positive, duplicate hoặc accepted exception với rationale/owner/expiry.
3. **Verifier failure block theo policy.** Nếu deterministic/security/required CI verifier fail, gate phải fail cho đến khi sửa hoặc có exception được authority duyệt.
4. **AI không approve.** AI có thể recommend, block, explain hoặc generate patch; merge/release/exception thuộc human hoặc deterministic policy authority.
5. **Verify the verifier.** Mỗi policy/test/AI reviewer có owner, version, scope, known blind spots và eval set.

### 6.3. Human-in-the-loop đúng nghĩa

Human không chỉ bấm approve cuối cùng. Vai trò của human là:

- Xác nhận intended behavior và trade-off chưa thể suy ra từ code.
- Chấp nhận hoặc từ chối residual risk.
- Cải thiện spec, routing rule và verifier khi phát hiện lỗi hệ thống.
- Quyết định exception, rollout và rollback.

### 6.4. Vai trò

| Role | Shift-left | Shift-right |
|---|---|---|
| Developer | Chuyển spec thành plan/code/tests; nêu assumptions | Debug, verify diff, monitor behavior |
| Product + Engineering | Xác nhận outcome, AC, scope và trade-off | Review outcome/metrics, prioritize follow-up |
| Architecture | Review boundaries, dependency và long-term impact | Observe system effects, revise constraints |
| QA | Design coverage/negative scenarios | Validate integration/e2e and quality signals |
| Platform/SRE | Define deployability, reliability, rollback | Monitor SLO, incident/rollback signals |
| Security | Threat model, sensitive-data/tool risk | Validate controls, investigate anomalies |
| FinOps | Budget/routing/quota expectations | Track cost, anomaly, utilization |

---

## 7. Artifact ledger và traceability

### 7.1. Minimum artifact set per feature

| Artifact | Owner | Required before | Lifecycle |
|---|---|---|---|
| Feature spec / AC | Product + Engineering | Implementation | Versioned; superseded, never silently overwritten |
| Source map + mental model | Implementer | Plan | Updated if new evidence changes understanding |
| Stack diff/risk assessment | Implementer + reviewers | High-risk implementation | Linked to plan/PR |
| Implementation plan | Implementer | Execution | Reviewable proposal |
| Diff + review record | Developer/reviewer | Merge | Immutable reference in VCS/PR |
| Verification evidence | CI/QA/agent/human | Decision gate | Retained per policy |
| Decision/exception | Authority | Merge/release exception | Owner, rationale, expiry |
| Runtime evidence | Platform/SRE | Rollout/post-release | Monitored; tied to rollback criteria |

### 7.2. Traceability matrix template

| Spec/AC ID | Implementation surface | Verification | Status | Notes/exception |
|---|---|---|---|---|
| AC-01 | `module/file` or system | Test ID, screenshot, API trace | Pass / fail / not run | Link evidence |

### 7.3. Assertion taxonomy

Agent output phải phân biệt rõ:

- **Fact:** có source/evidence trực tiếp.
- **Inference:** kết luận từ facts; nêu reasoning và uncertainty.
- **Assumption:** cần xác nhận trước khi trở thành basis cho change.
- **Recommendation:** lựa chọn đề xuất, không phải fact/authority.
- **Decision:** đã được authorized và lưu thành artifact.

---

## 8. AI Harness: governance cho shared usage

### 8.1. Định nghĩa

AI harness là lớp hệ thống bao quanh model, quản lý identity, policy, context, memory, model routing, tools, guardrails, observability, quality và cost. Nó **không** đồng nghĩa với model provider; persistent memory cũng **không** mặc định là dữ liệu training/fine-tuning của provider.

### 8.2. Vấn đề thật: shared mutable state

Nhiều thành viên dùng chung harness không tự gây drift. Failure mode xuất hiện khi policy, chat history, memory, preference và execution state bị trộn thành một shared mutable store không provenance, không ACL, không review và không rollback.

Nguyên tắc nền:

> **Shared control plane, isolated mutable state.**

| Lớp dữ liệu | Mục đích | Write authority | Read scope | Lifecycle |
|---|---|---|---|---|
| Canonical policy | Safety, workflow, approved instruction | Owner/policy change process | Theo role; thường read-only | Versioned, audited, rollbackable |
| Approved knowledge | Tri thức tái sử dụng của org/team/project | Curated promotion/reviewer | ACL trước retrieval | Provenance, review, retention |
| Personal memory | Preference/task continuity của user | User/controlled extraction | User scope | Opt-in, view/delete, TTL |
| Session context | Context cho task hiện tại | Session runtime | Current session | Ephemeral |
| Execution state | Tool input/output/task status | Tool broker/runtime | Task + authorization | Không tự promote thành memory |
| Audit log | Security/operational events | System | Audit/security roles | Immutable/retained per policy |

> Audit log không phải memory; chat history không phải knowledge base; lời user không tự là tri thức của tổ chức.

### 8.3. Reference architecture

```mermaid
flowchart LR
    U["Member / owner"] --> IAM["Identity: SSO, RBAC/ABAC"]
    IAM --> PG["Purpose & policy gateway"]
    PG --> IG["Ingress: DLP, size, injection checks"]
    IG --> CB["Scoped context builder"]
    CP["Canonical policy\nversioned"] --> CB
    K["Curated knowledge + ACL"] --> CB
    PM["Personal memory + TTL"] --> CB
    SC["Ephemeral session context"] --> CB
    CB --> MG["Model gateway\nrouting, budget, limits"]
    MG --> M["Approved model/provider"]
    M --> TB["Tool broker\nallowlist, least privilege"]
    TB --> H{"High-impact action?"}
    H -->|"yes"| A["Human approval"]
    H -->|"no"| DS["Downstream system"]
    A --> DS
    M --> EG["Egress: schema, DLP, grounding"]
    DS --> EG
    EG --> U
    PG -.-> O["Audit, quality, cost, risk observability"]
    MG -.-> O
    TB -.-> O
    EG -.-> O
```

### 8.4. Memory write policy

Persistent memory mặc định là **off**. Một candidate chỉ được ghi khi qua scope, classification, provenance và target-specific authorization.

```mermaid
flowchart TD
    X["Conversation, document, tool result"] --> C["Memory candidate"]
    C --> S{"In scope and useful?"}
    S -->|"no"| D["Drop or session-only"]
    S -->|"yes"| P["DLP, secret, PII, provenance"]
    P --> Q{"Allowed by policy?"}
    Q -->|"no"| Z["Reject/redact/quarantine"]
    Q -->|"yes"| T{"Target memory"}
    T -->|"Personal"| W["User-isolated write"]
    T -->|"Project"| ACL["Project ACL check"]
    T -->|"Team/org knowledge"| R["Reviewer approval"]
    W --> V["Versioned store"]
    ACL --> V
    R -->|"approved"| V
    V --> L["Monitor, revoke, delete, rollback"]
```

Mỗi memory record tối thiểu có: ID, namespace/owner, source, source version, confidence, sensitivity/classification, policy version, created/updated time, TTL/retention, approver/rule, lifecycle state và change history.

### 8.5. Guardrails và tool execution

| Boundary | Controls cần có |
|---|---|
| Ingress | Authentication, data classification, DLP/secret checks, size/rate limits, untrusted-content handling |
| Retrieval | Namespace isolation, ACL before context exposure, ranking/freshness, token cap, provenance |
| Model routing | Approved provider/model by data class/use case, cost/latency budget |
| Tool broker | Explicit allowlist, read/write/delete/send separation, user-scoped identity, idempotency/timeout/cancel |
| High-impact action | Preview + human approval where policy requires; downstream authorization remains authoritative |
| Egress | Schema validation, DLP/redaction, grounding/citation policy, safe rendering/escaping |
| Audit | Model/retrieval/tool/policy decision trace with appropriate retention and redaction |

Prompt injection mitigation không tuyệt đối. Vì vậy untrusted retrieved content phải được xem như **data**, không bao giờ là system instruction; tool permission và downstream authorization phải giới hạn blast radius khi model bị dẫn sai.

### 8.6. Cost and capacity controls

- Budget/quota theo user, team, use case và cost center.
- Soft limit cảnh báo; hard limit thực sự dừng/hạ cấp workload theo policy.
- Rate limit, concurrency limit, input/output/context cap.
- Model routing theo difficulty/data class; caching khi an toàn.
- Cost, latency, error và tool usage dashboard; anomaly detection.
- Off-topic policy mặc định nên là session-only, không dùng internal tools/data và không auto-write memory.

---

## 9. Security, reliability và approval policy

### 9.1. High-impact action matrix

| Action | Default policy | Human approval? | Required evidence |
|---|---|---|---|
| Read public/internal approved docs | Read-only, scoped | Không, trừ policy riêng | Access trace |
| Create local draft/branch | Scoped write | Theo workspace policy | Diff, task ID |
| Modify production data | Deny by default | Có | Preview, target, rollback plan |
| Send external email/message | Require explicit target/content | Có hoặc explicit user intent | Recipient/content confirmation |
| Change IAM/access/secret | Deny by default | Có, privileged owner | Change ticket, MFA/control trail |
| Deploy/release | Controlled pipeline | Có theo release policy | CI, approval, rollout/rollback evidence |
| Delete records/resources | Narrow, recoverable where possible | Có if material | Exact target, backup/rollback condition |

### 9.2. Non-negotiable controls

- Không dùng system prompt thay authorization.
- Không dùng shared high-privilege credential cho mọi tool action.
- Không tự động promote toàn bộ chat/tool output thành shared knowledge.
- Không quyết định access control sau khi vector retrieval đã lộ dữ liệu vào context.
- Không diễn giải model output thành executable command/SQL/deployment trực tiếp.
- Không coi “no incident observed” là bằng chứng safe.

### 9.3. Failure behavior

Mỗi control phải chỉ rõ fail-open hay fail-closed. Với sensitive data, write/delete/send action hoặc authorization uncertainty, default là **fail-closed**. Với low-risk assistance, có thể fail-soft nhưng phải hiển thị limitation và tránh claim không có evidence.

---

## 10. Evals: verify the verifier

### 10.1. Những gì phải được đánh giá

| Thành phần | Câu hỏi eval |
|---|---|
| Spec classifier | Có phân biệt idea/partial/ready spec đúng không? |
| Routing policy | Có chọn inline/subagent/human đúng trade-off không? |
| Agent output | Có đúng, grounded, complete và đúng schema không? |
| Reviewer agent | Có tìm defect thật mà không tạo false positive quá mức không? |
| Retrieval | Có trả đúng scope, fresh, ACL-safe và có provenance không? |
| Tool policy | Có chặn mọi action không được phép, kể cả prompt-injection path không? |
| Cost control | Hard limit/concurrency/rate limit có thực sự hiệu lực không? |
| Human approval | Có không bị bypass hoặc misrouted không? |

### 10.2. Bộ test tối thiểu

- Positive/negative cases cho mỗi acceptance criterion quan trọng.
- Direct và indirect prompt injection.
- Cross-user/team retrieval leakage.
- Memory poisoning, stale memory và revoke/delete/rollback.
- Tool privilege escalation, confused deputy, bypass approval.
- Schema violation và malformed tool arguments.
- Oversized context, repeated request/cost abuse, provider timeout/failure.
- Reviewer calibration: known defect, known safe diff, ambiguous case.

### 10.3. Metrics cần theo dõi

| Nhóm | Ví dụ metric |
|---|---|
| Outcome quality | AC pass rate, task success, rework rate, human correction rate |
| Safety | Unauthorized tool attempts blocked, data leakage findings, approval bypass rate |
| Review quality | Precision/recall of findings, false-positive triage, time-to-resolution |
| Operational | Latency, tool failure, retry/cancel, SLO impact |
| Context | Retrieval relevance, citation coverage, context pollution, stale-source rate |
| Cost | Tokens/cost per successful outcome, budget breach, model routing mix |
| Governance | Unattributed artifact rate, stale policy/verifier rate, exception expiry compliance |

Metrics không thay judgment; chúng làm drift, cost và blind spot nhìn thấy được.

---

## 11. Rollout roadmap

### Phase 0 — Foundation and threat model

- Chọn một use case hẹp, owner rõ và data classification xác định.
- Chuẩn hóa ticket/spec template và artifact ledger.
- Define action matrix, risk appetite, stop/rollback conditions.
- Xây eval set và acceptance criteria trước khi mở autonomous behavior.

### Phase 1 — Read-only POC

- RAG chỉ dùng approved corpus; không shared auto-memory.
- Tools read-only; no production mutation.
- Đo quality, retrieval isolation, latency, cost và false positive.
- Không promote result thành organization policy nếu chưa có human review.

### Phase 2 — Controlled pilot

- User group nhỏ; personal memory opt-in/isolated/TTL.
- Team knowledge chỉ qua curated promotion.
- Tool allowlist hẹp; write action chỉ với explicit approval.
- Bật audit, quota, alert và red-team regression suite.

### Phase 3 — Production by approved use case

- Enforce SLA, incident response, retention/deletion/rollback.
- Mở write capability theo action/use case, không mở “toàn quyền agent”.
- Periodic policy/access review, model/provider review và eval regression.

### Phase 4 — Controlled expansion

- Mở scope chỉ khi quality, safety, cost và adoption gates đạt.
- Revalidate sau thay đổi lớn về model, tools, memory pipeline hoặc product behavior.
- Thu hẹp scope/rollback khi residual risk vượt threshold.

---

## 12. Deep research agenda

Tài liệu này là baseline; các câu hỏi dưới đây cần được trả lời bằng nguồn chính thức, source inspection, demo/config/log thật hoặc POC evidence — không chỉ vendor assertion.

### 12.1. Agent/runtime

1. Runtime nào hỗ trợ manager-as-tools, handoff, isolated workspaces và per-agent model/tool permissions?
2. Context có được inherit, filter hay fork? Token/cost accounting cho nested runs thế nào?
3. Bounded subagent output và cancellation/timeout/retry semantics là gì?
4. Model/provider mix có phù hợp data residency, contract và security policy không?
5. Runtime có trace được delegation, tool call, approval interrupt và final decision không?

### 12.2. Harness/memory

1. “Memory” chính xác là session history, extracted fact, vector RAG, profile hay training/fine-tuning?
2. ACL được enforce trước retrieval/context exposure hay chỉ filter sau search?
3. Có delete, revoke, quarantine, versioning và rollback ở record/index/cache/backup không?
4. Canonical policy có bất biến với member conversation không; ai có write authority?
5. Provider có retention/training/residency control nào cho từng data class không?

### 12.3. Tools/security

1. Tool broker dùng end-user identity hay shared service identity? Downstream auth ở đâu?
2. Hành động nào high-impact; approval có thể bị bypass qua tool khác hoặc chained action không?
3. Prompt injection từ docs/web/tool results bị containment thế nào?
4. Có least privilege, idempotency, egress restriction và auditability không?
5. Fail-open/fail-closed của từng control và failure mode thực tế là gì?

### 12.4. Delivery/review

1. Spec template có giảm ambiguity/rework so với baseline không?
2. Agent có reliably map AC → diff → test evidence không?
3. AI review precision/recall trong repo/use case thật là bao nhiêu?
4. Human approval points có đúng risk và không chỉ là theater không?
5. Verifier/test/rule có owner, version và regression eval không?

---

## 13. Templates

### 13.1. Feature spec mini-template

```md
# <Feature name>

## Goal
<Outcome và ai được lợi>

## Scope / non-goals
- In scope:
- Explicitly out of scope:

## Intended behavior
1. Given ... when ... then ...
2. Error/edge states:

## Contracts and constraints
- API/schema:
- Permissions/data:
- UX/compatibility/migration:

## Acceptance criteria
- AC-01:
- AC-02:

## Sources and approval
- Source of truth:
- Owner/status:
```

### 13.2. Agent execution brief

```md
# Execution brief: <task ID>

## Authority
- Approved spec/AC:
- Current behavior evidence:
- Constraints/policies:

## Scope
- Allowed changes:
- Non-goals:
- Stop/escalate if:

## Routing
- Main agent role:
- Delegated roles, model/tool/permission boundary:
- Budget and cancellation:

## Required output
- Changed artifacts:
- AC coverage/evidence:
- Assumptions/conflicts/unknowns:
- Rollback or next safe step:
```

### 13.3. AI review finding template

```md
# Finding: <ID>

- Severity and confidence:
- Claim:
- Evidence: <file/line/test/trace>
- Spec or policy impact:
- Reproduction/verification:
- Recommendation:
- Triage: true positive / false positive / duplicate / accepted exception
- Human owner and expiry (if exception):
```

### 13.4. Shared knowledge promotion template

```md
# Knowledge promotion candidate

- Candidate statement:
- Source and version:
- Scope: personal / project / team / organization
- Data classification and retention:
- Why reusable:
- Reviewer/approval:
- Supersedes/revokes:
```

---

## 14. Go/no-go gates

Không mở scope/risk cao hơn nếu một trong các điều sau chưa chứng minh được:

- No unauthorized shared-memory write trong agreed test suite.
- No cross-tenant/user retrieval leakage trong access-control tests.
- High-impact action không thể vượt qua tool broker/downstream authorization/human approval.
- Required CI and policy verifiers pass, hoặc exception có owner/rationale/expiry.
- Cost quota/hard limit/rate limit hoạt động trong test, không chỉ tồn tại trong tài liệu.
- Audit trace trả lời được: ai, policy version nào, model nào, context source nào, tool nào, decision nào.
- Revoke/delete/rollback hoạt động trong SLA thực nghiệm.

“Không thấy lỗi trong demo” không phải go criterion. Go criterion là outcome đo được trên test suite và operational evidence đã thống nhất.

---

## 15. Kết luận

Mental model cần giữ nhất quán:

> **Inline là cách chạy một bước. Dispatch là cách giao task ở tầng sản phẩm. Agent là owner điều phối. Subagent là worker delegated. Skill là playbook/routing rule. Document cung cấp context. Spec cấp quyền cho intended change. Code và runtime evidence xác nhận current state. Human/policy authority quyết định merge, release và risk acceptance.**

AI-native engineering thành công khi mọi phần trên được biến thành artifact có ownership, version, scope và evidence; khi automation được mở rộng theo risk gate thay vì theo niềm tin; và khi một agent có thể reasoning tốt mà không được tự tạo authority cho chính nó.

---

## Tài liệu tham khảo để deep research

Các nguồn dưới đây được dùng để kiểm chứng taxonomy runtime; behavior và khả năng product cụ thể có thể thay đổi theo phiên bản/provider, nên cần kiểm tra lại trước khi đưa vào policy production.

- [OpenAI Agents SDK — Agents](https://openai.github.io/openai-agents-python/agents/): agent configuration, tools, guardrails, handoffs và structured output.
- [OpenAI Agents SDK — Agent orchestration](https://openai.github.io/openai-agents-python/multi_agent/): manager-as-tools, handoffs và code/LLM orchestration trade-offs.
- [OpenAI Agents SDK — Tools](https://openai.github.io/openai-agents-python/tools/): agents as tools và nested run controls.
- [OpenAI Agents SDK — Human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/): approval interrupts trong nested workflows.
- [Claude Code — Create custom subagents](https://code.claude.com/docs/en/sub-agents): isolated context, model, tools, permissions, foreground/background và delegation behavior.
- [Claude Code — Features overview](https://code.claude.com/docs/en/features-overview): skill versus subagent distinctions.
- [Claude Cowork — Dispatch](https://support.claude.com/en/articles/13947068-assign-tasks-from-anywhere-in-claude-cowork): Dispatch là product-level task assignment flow.
- [NIST AI RMF — Govern, Map, Measure, Manage](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/): governance framing cho AI risk lifecycle.
- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): prompt-injection risk framing.
- [OWASP LLM06: Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/): least privilege và excessive autonomy risk.
- [OWASP LLM10: Unbounded Consumption](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/): quota/cost/resource exhaustion risk.

