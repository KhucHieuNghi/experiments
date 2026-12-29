# Modern Search & Digital Infrastructure — Source of Truth (Full Architecture, SOP & Checkpoints)

> **Tài liệu nguồn (Source of Truth)** tổng hợp đầy đủ 100% kiến thức từ toàn bộ tài liệu thu thập (Modern SEO/AEO/GEO/AIO/SXO, 10 Pillars, 21 Tactics 2027, On-Page Toolkit, 9 Kênh Digital, AI Agents for AEO, **9 Lớp Xây Entity**, **Layers of SEO: From Crawled to Converted**, và **Khung Marketing AI Philip Kotler `R → S → T → P → MM → I → C`**) — tổ chức theo **2 góc nhìn độc lập** (**chưa bao gồm báo giá**):
> 1. **VIEW 1 — Người triển khai & Lên Offer (Internal · Playbook, SOP & Checkpoints):** Toàn bộ quy trình kỹ thuật 1-1 theo thứ tự **Layer 0 → Layer 5** tương ứng **Phase 0 → Phase 5** và **Gate Checkpoints `CP-0` → `CP-5`**, 9 Lớp Xây Entity, KPI 3 tầng + 5 tầng SEO, Khung Kotler và bản đồ 9 Kênh Digital.
> 2. **VIEW 2 — Khách hàng / Đối tác (Client-Facing · High-Level):** Gọn nhẹ, trực quan theo 5 Modules dịch vụ, thước đo chuyển đổi, phân vai phối hợp minh bạch và lộ trình 4 bước.

---

## VIEW 1 — NGƯỜI TRIỂN KHAI & LÊN OFFER (Internal · Playbook & SOP)

### 1.1. Bức tranh Vĩ mô: Hệ thống Kỹ thuật đứng ở đâu trong Quy trình Marketing AI (Philip Kotler `R → S → T → P → MM → I → C`)

> **Nguyên tắc nền tảng:** *AI không thay thế quy trình Marketing. Làm nhanh một việc sai chỉ sai nhanh hơn.* SEO, Ads, Content, TikTok chỉ là một phần của bước **MM (Marketing Mix)**; nếu doanh nghiệp để trống **R–S–T–P**, làm rời rạc sẽ không ra đơn.

| Giai đoạn Kotler | Bản chất Marketing | Phần Software Engineer & AI Data hỗ trợ (`Core / Shared`) | Phần Con người / Doanh nghiệp phải giữ (`Out of Scope`) |
| :--- | :--- | :--- | :--- |
| **1. R — Research** | PESTLE, 5 áp lực Porter, Đối thủ, Khách hàng, SWOT | **[Shared]** Quét & tóm tắt báo cáo/đối thủ, gom đánh giá khách hàng, trích xuất Keyword/SERP/Intent, gắn đo lường thử nghiệm A/B kỹ thuật | Gặp & quan sát khách thật, phỏng vấn sâu, quyết định cơ hội thị trường |
| **2. S — Segmentation** | Chia nhóm B2C (địa lý, nhân khẩu, tâm lý, hành vi) / B2B (ngành, quy mô, người quyết, cỡ đơn) | **[Core/Shared · L5]** Gom nhóm phân khúc từ dữ liệu mua hàng & CRM, phát hiện nhóm nhỏ bị bỏ sót | Chốt 3–5 chân dung khách hàng thực tế (lưu ý nhóm ngoại lệ AI dễ bỏ qua) |
| **3. T — Targeting** | Chấm điểm nhóm & chọn cách phủ (Đại trà / Phân biệt / Tập trung / Vi mô) | **[Shared · L3/L5]** Dữ liệu hành vi dự đoán nhóm dễ mua/dễ rời đi; chuẩn hóa tệp dữ liệu sạch đẩy sang nền tảng Ads | Quyết định phục vụ ai, bỏ ai (không cố bán cho tất cả mọi người) |
| **4. P — Positioning** | Khung so sánh, điểm tương đồng/khác biệt, câu định vị mẫu (*Với [nhóm khách], [thương hiệu] là [loại hàng] giúp [lợi ích chính], vì [lý do để tin]*) | **[Input → Layer 2]** Chuyển hóa câu định vị & Brand Facts đã chốt thành **Định danh Entity, Schema & Thông điệp cấu trúc** trên Website | Giữ giọng riêng, lời hứa thương hiệu và giá trị khác biệt thật |
| **5. MM — Marketing Mix** | 4P (Product, Price, Place, Promotion) + 3P dịch vụ (People, Process, Physical Evidence) + soát lại bằng 4C | **[Core · L1–L2–L5]** Tối ưu kênh phân phối số (**Place**: Website/SXO/Feeds) & hạ tầng kỹ thuật (**Promotion**: Technical SEO/AEO, Email SPF/DKIM, Zalo OA/ZNS API, Pixel/CAPI) | Sản phẩm, định giá, viết Content/Copy, làm ảnh/video, chạy ngân sách Ads, PR/Backlink |
| **6. I — Implementation** | Kế hoạch 90 ngày (việc gì, ai làm, khi nào xong, tốn bao nhiêu, đo bằng gì), thống nhất Marketing–Sales về **Lead tốt** | **[Core · L0–L5]** SOP triển khai 6 Phase + Gate Checkpoints (`CP-0`..`CP-5`), tích hợp kỹ thuật Chatbot lọc lead & đẩy hồ sơ Lead tự động sang CRM cho Sales | Đặt mục tiêu, duyệt nội dung, viết kịch bản bán hàng/chatbot, quản lý ngân sách, gặp khách tạo niềm tin |
| **7. C — Control** | 4 loại kiểm soát (Kế hoạch năm · Sinh lời · Hiệu suất · Chiến lược) · Vòng lặp: *Đặt mục tiêu → Đo → Tìm nguyên nhân lệch → Sửa → Quay lại R* | **[Core · L3–L5]** Hợp nhất dữ liệu đa kênh vào **Dashboard KPI 3 tầng** (không chỉ đếm like/view ảo), cảnh báo sớm khi lệch & gợi ý điểm cần soát *(không để AI thành hộp đen)* | Hiểu vì sao chỉ số lệch, điều chỉnh chiến lược kinh doanh/giá/sản phẩm/sales |

#### Định nghĩa **KPI 3 Tầng** (Control Dashboard — Layer 3 & Layer 5)
1. **Tầng 1 — Truyền thông & Tìm kiếm (`L3`):** Tiếp cận, Organic Traffic, AI Citations/Mentions, Leads, Tỷ lệ chuyển đổi *(chi tiết hóa bằng 5 tầng SEO → SXO bên dưới)*.
2. **Tầng 2 — Khách hàng (`L3 + L5 CRM`):** Chi phí có 1 khách (`CAC`), Giá trị vòng đời (`CLV`), Tỷ lệ mua lại (`Repeat Rate`), Mức sẵn lòng giới thiệu (`NPS`).
3. **Tầng 3 — Kinh doanh (`Đối tác đối chiếu`):** Doanh thu, Lợi nhuận, Thị phần *(nối dữ liệu chuyển đổi về hiệu quả kinh doanh thực, không chỉ đếm like/view)*.

#### Quy tắc Chẩn đoán Lệch trên Dashboard (Control Loop)
- **Nhiều người xem, ít người hỏi** *(High Impressions/Traffic, Low Leads)* → Soát lại **Targeting (T), Positioning (P), thông điệp & SXO/CTA trang đích**.
- **Nhiều người hỏi, ít người mua** *(High Leads, Low Sales)* → Soát lại **Giá, Chào hàng, quy trình Sales & chuẩn Lead tốt**.
- **Mua 1 lần rồi thôi** *(Low Repeat Rate / Retention)* → Soát lại **Sản phẩm & Dịch vụ**.

---

### 1.2. Nguyên tắc Ranh giới & 3 Ownership Groups

| Group | Định nghĩa | Quy tắc tuân thủ cho Nhân viên / Kỹ sư triển khai |
| :--- | :--- | :--- |
| **Group A — Core Scope** | 100% thuộc Software Engineer (Kỹ thuật, Code, 9 Lớp Entity/Schema, Crawl/DOM, CWV, Tracking, AI Visibility, API Integration, AI Agents). | **Trực tiếp triển khai & nghiệm thu bằng Gate Checkpoint (`CP-0`..`CP-5`).** Mọi thay đổi production phải qua backup/staging và đạt tiêu chí Pass. |
| **Group B — Shared / Advisory** | Vùng giao thoa Kỹ thuật ↔ Nội dung & Dữ liệu (Xuất dữ liệu Research/Keyword/SERP/Citation Gap, cung cấp Template AEO/AIO/Entity Page, danh sách URL cần Content Refresh, pipeline transcript/alt-text). | **Chỉ bàn giao dữ liệu, khung chuẩn & danh sách ưu tiên;** không tự ý viết bài hoặc sửa tuyên ngôn thương hiệu khi chưa được Đối tác duyệt. |
| **Group C — Out of Scope** | Quyết định chiến lược R–S–T–P, Content Writing, Evergreen/Original Research, Expert Articles, Video/Design, Backlink/Digital PR, tạo bài Wikipedia/PR, Social/Community Ops (TikTok, Threads, FB, Reddit, Reviews), Paid Ads Media Buying, viết kịch bản Chatbot/đăng ký & phí ZNS, Vận hành TMĐT hằng ngày, Thuê/quản lý Agency ngoài. | **Tuyệt đối không tự nhận làm ngoài phạm vi.** Chốt ranh giới ngay tại **CP-0 (Kickoff)**; nếu phát sinh yêu cầu ngoài scope → tách hạng mục và chuyển về team Marketing/Agency của Đối tác. |

---

### 1.3. 5 Tầng Mục tiêu & Chỉ số Thành công — Layers of SEO (From Crawled to Converted)

| Tầng | Mục tiêu cốt lõi | Trọng tâm kỹ thuật & Nền tảng | Tài sản AI đọc (AI Reads) | Chỉ số đo lường thành công (Success Metrics · L3) |
| :--- | :--- | :--- | :--- | :--- |
| **1. SEO** *(Search Engine Optimization)* | Get Crawled → Indexed → Ranked | Technical SEO, Internal Linking, Core Web Vitals, Schema, E-E-A-T *(Content Quality, Topical Authority, Backlinks: Shared/Out)* | HTML DOM, Sitemap, Links | `Rankings` · `Organic Traffic` · `Indexed Pages` |
| **2. AEO** *(Answer Engine Optimization)* | Become the Direct Answer | Tối ưu cho Google AI Overviews, Featured Snippets, Voice Search, FAQ Answers, Rich Results (Question-first, trả lời ngắn trực diện 2 dòng, Lists, Tables, FAQ Schema, Clear Entities) | Q&A Blocks, Lists, HTML Tables, FAQ Schema | `AI Overviews` · `Featured Snippets` · `Zero-click Visibility` |
| **3. GEO** *(Generative Engine Optimization)* | Get Cited by AI | Nền tảng: **ChatGPT, Gemini, Perplexity, Claude, Copilot** · Entity consistency, Fresh updates, Structured content *(Original research, Statistics, Expert opinions, Brand mentions: Shared/Out)* | Structured Citations, Entity Graph, Fresh Facts | `AI Citations` · `AI Mentions` · `Brand References` |
| **4. AIO** *(AI Optimization)* | Make Content AI-Friendly | Semantic entities, Knowledge Graph signals, Machine-readable content, Structured data, Consistent brand info, Multimedia, Freshness | **6 định dạng:** `Text` · `Images` · `PDFs` · `Videos` · `Tables` · `Structured Data` | `AI Understanding` · `Entity Recognition` · `Better AI Visibility` |
| **5. SXO** *(Search Experience Optimization)* | Turn Visitors Into Customers | UX, Page Speed, Navigation, Trust Signals (Reviews/Proof), Readability, CTAs, Conversion Rate, Mobile Experience | Mobile UX, Funnel Events | `Engagement` · `Leads` · `Sales` · `Revenue` *(+ CRM: CAC, CLV, Repeat Rate, NPS)* |

---

### 1.4. 9 Lớp Xây Entity (Theo Mức Độ Quan Trọng Giảm Dần — Áp dụng cho Layer 1 & Layer 2)

| Thứ tự | Lớp Entity | Yêu cầu triển khai chi tiết | Layer | Group |
| :-: | :--- | :--- | :-: | :--- |
| **1** | **Định danh** | Danh tính rõ ràng: entity này là ai, tên chuẩn (canonical name) là gì *(lấy từ bước P — Định vị của Đối tác)* | L2 | **Core (A) + Shared (B)** |
| **2** | **Nội dung sở hữu** | Entity page chuyên biệt: H1 rõ thực thể, cấu trúc **answer-first**, next-step theo **DLN (luồng điều hướng logic)** | L2 | **Core (Template) + Shared (Copy)** |
| **3** | **Liên kết nội bộ** | **Contextual internal link từ 3 đến 5 trang** liên quan trỏ về entity page | L1, L2 | **Core (A)** |
| **4** | **Schema** | Triển khai `DefinedTerm` / `Service` / `FAQPage` / `Organization` / `Product` — **khớp 100% DOM, validate pass** | L2 | **Core (A)** |
| **5** | **Disambiguation** *(Khử mơ hồ)* | Context sentence, context word, canonical name, **synonym map** (bản đồ từ đồng nghĩa để máy không nhầm lẫn thực thể) | L2 | **Core (Code/Schema) + Shared (Terms)** |
| **6** | **sameAs + KG** | Neo thực thể vào **Knowledge Graph** bằng mã `sameAs` trỏ tới **Wikipedia, Wikidata** & hồ sơ xác thực sẵn có *(chỉ liên kết kỹ thuật; không tạo bài Wikipedia/PR)* | L2 | **Core (A)** *(Liên kết kỹ thuật)* |
| **7** | **Bằng chứng (★ Lớp cần lưu ý)** | Case study, author info, chính sách minh bạch — chuẩn **E-E-A-T** | L2 | **Core (UI/Author Schema) + Out (Nội dung Case Study)** |
| **8** | **Render & DOM** | Đảm bảo toàn bộ entity signals render trong **HTML DOM** để Googlebot & AI Crawlers đọc được trực tiếp | L1, L2 | **Core (A)** |
| **9** | **Nhất quán ngoài** | Đồng bộ **Social + Google Business Profile (GBP) + Citation bên ngoài** nhất quán tuyệt đối với Website | L2 / — | **Core (GBP/sameAs) + Out (Off-site Citations)** |

---

### 1.5. Quy trình Triển khai Chuẩn (SOP) & Gate Checkpoints (`L0→L5` đồng bộ 1-1 với `Phase 0→5` & `CP-0→CP-5`)

> **Quy tắc vận hành theo gói:** Dự án đi tuần tự qua các Phase nằm trong **gói dịch vụ đã ký** (Khối 1, Khối 2 hoặc Full Khối 3). **Không chuyển sang Phase kế tiếp khi chưa đạt đủ tiêu chí Pass tại Gate Checkpoint hiện tại.**

```mermaid
flowchart LR
    P0["PHASE 0 · L0\nAccess, Scope & Baseline"] --> CP0{"CP-0\nQuyền, Scope &\nBackup OK?"}
    CP0 -- "Fail: Bổ sung quyền" --> P0
    CP0 -- "Pass" --> P1["PHASE 1 · L1\nTech SEO, DOM & AI Bots"]
    P1 --> CP1{"CP-1\nCrawl, DOM,\nCWV & Bots OK?"}
    CP1 -- "Fail: Fix code" --> P1
    CP1 -- "Pass" --> P2["PHASE 2 · L2\n9-Layer Entity & SXO"]
    P2 --> CP2{"CP-2\nSchema 0 Lỗi &\nEntity Sync OK?"}
    CP2 -- "Fail: Fix Schema/UI" --> P2
    CP2 -- "Pass" --> P3["PHASE 3 · L3\nMeasurement & Control"]
    P3 --> CP3{"CP-3\nEvents, CAPI &\nKPI 3 Tầng OK?"}
    CP3 -- "Fail: Debug tag" --> P3
    CP3 -- "Pass" --> P4["PHASE 4 · L4\nOn-Page & Shared Pack"]
    P4 --> CP4{"CP-4\nMeta Fixed &\nHandover OK?"}
    CP4 -- "Fail: Bổ sung Meta/Data" --> P4
    CP4 -- "Pass (Không gồm L5)" --> END1["Go-Live & Control Loop ↻"]
    CP4 -- "Pass (Có L5)" --> P5["PHASE 5 · L5\nMarTech & AI Agents"]
    P5 --> CP5{"CP-5\nSync Live &\nAlerts OK?"}
    CP5 -- "Fail: Fix API/Alert" --> P5
    CP5 -- "Pass" --> END2["Go-Live & Full Automation ↻"]
```

#### Bảng SOP Chi tiết theo từng Layer & Tiêu chí Nghiệm thu (Definition of Done)

| Phase / Layer | Group | Đầu vào bắt buộc (Input) | Đầu việc thực thi (SOP Tasks) | Gate Checkpoint & Tiêu chí Pass (Definition of Done) |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 0 · Layer 0**<br>Access, Permissions & Baseline | **Core (A)** | • Danh sách tài khoản đối tác<br>• Câu định vị (`P`) & mục tiêu kinh doanh | 1. Tiếp nhận quyền tối thiểu (RBAC) vào CMS/Repo/CDN/GSC/Bing/GA4/GTM/GBP/Ads Pixel/CRM/Zalo.<br>2. Chốt văn bản ranh giới Scope (`Core` / `Shared` / `Out`) ngay lúc Kickoff.<br>3. Chụp backup & xác nhận môi trường Staging/Rollback.<br>4. Chạy Crawl & Baseline Audit (tốc độ, index, DOM signals, lỗi tracking, AI visibility gốc). | **`CP-0` — Access, Scope & Baseline Gate:**<br>☑ Đủ 100% quyền truy cập theo gói đã ký.<br>☑ Đối tác xác nhận rõ ranh giới Scope (Content/Backlink/Ads/PR thuộc Đối tác).<br>☑ Có phương án backup/rollback đã kiểm chứng.<br>☑ Đã xuất Baseline Report (Index, CWV, Tracking Gaps, AI Mentions gốc). |
| **Phase 1 · Layer 1**<br>Technical SEO, Render/DOM & AI Crawlability | **Core (A)** | • `CP-0` Pass<br>• Báo cáo lỗi Crawl & CWV | 1. Chuẩn hóa `robots.txt`, XML Sitemap động, Canonical, Redirect 301, fix 4xx/5xx & duplicate URL.<br>2. Mở quyền AI Crawlers (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`), cấu hình `llms.txt`.<br>3. **Render & DOM (Lớp 8 Entity):** Đảm bảo text, bảng, PDF/video metadata, entity signals đến được Googlebot/AI Bots qua HTML sạch (SSR/SSG).<br>4. Chuẩn hóa Site Architecture, URL, Heading (`H1–H6`), **3–5 Contextual Internal Links** về Entity Pages.<br>5. Tối ưu ảnh (WebP/AVIF, lazy-load, alt-text kỹ thuật) & Core Web Vitals Mobile. | **`CP-1` — Technical, DOM & Crawl Gate:**<br>☑ 0 lỗi 5xx và 0 broken internal links ở các trang trọng yếu.<br>☑ View-source / DOM inspection thấy nội dung chính & entity signals trong HTML thô.<br>☑ `robots.txt` không chặn nhầm Googlebot & AI Bots.<br>☑ CWV Mobile đạt chuẩn (LCP < 2.5s · INP < 200ms · CLS < 0.1) **hoặc cải thiện ≥20% so với Baseline** nếu bị giới hạn hạ tầng Đối tác. |
| **Phase 2 · Layer 2**<br>9-Layer Entity, Schema & AEO/AIO/SXO UX | **Core (A)** + **Shared (B)** | • `CP-1` Pass<br>• Brand Facts, Canonical Name, Synonym Map & E-E-A-T info từ Đối tác | 1. Triển khai đủ **9 Lớp Xây Entity**: Định danh, Entity Page (H1/Answer-first/DLN), Internal Links, **Disambiguation** (context sentence/synonym map), **`sameAs` + KG** (Wikipedia/Wikidata/Social/GBP sẵn có).<br>2. Cài JSON-LD Schema Graph (`Organization`, `LocalBusiness`, `DefinedTerm`, `Service`, `Product`, `Offer`, `FAQPage`, `Review`, `Author`, `Breadcrumb`).<br>3. Xây template chuẩn **AEO/AIO/SXO**: trả lời 2 dòng đầu, bảng giá/specs HTML text, 6 định dạng AI Reads (Text, Images, PDFs, Videos, Tables, Structured Data), block E-E-A-T/Reviews/CTA.<br>4. Gắn Freshness Hook cập nhật `dateModified` theo thay đổi dữ liệu thật. | **`CP-2` — Entity, Schema & UX Gate:**<br>☑ **0 Critical Errors** trên Rich Results Test & Schema Validator.<br>☑ Schema JSON-LD khớp 100% DOM hiển thị; đã neo `sameAs` + Disambiguation.<br>☑ Giá & thông số là HTML text/table (không nằm trong ảnh); có block E-E-A-T/Proof/CTA.<br>☑ Đối tác duyệt UI Template & Brand Facts đồng bộ trên Website/GBP. |
| **Phase 3 · Layer 3**<br>Measurement, KPI 3 Tầng & AI Visibility (`Control`) | **Core (A)** | • `CP-2` Pass<br>• Quyền GA4, GTM, GSC, Bing, Ads Pixel | 1. Fix Data Gaps (xử lý rớt/trùng event, cross-domain tracking).<br>2. Chuẩn hóa GA4, GTM (Web/Server-side), GSC, Bing Webmaster & Bing AI Reports.<br>3. Gắn Conversion Tracking (Form, Click Call, Click Zalo, Cart, Purchase) + định nghĩa **Lead tốt** khớp với Sales.<br>4. Cài & QA kỹ thuật Pixel/CAPI (Google Ads, Meta, TikTok — không chạy ads).<br>5. Theo dõi **AI Visibility** (20+ buyer questions trên ChatGPT, Gemini, Perplexity, Claude, **Copilot**, AI Overviews).<br>6. Dựng **Control Dashboard** theo **KPI 3 tầng** (Truyền thông/5-Layer SEO · Khách hàng CAC/CLV/Repeat/NPS · Kinh doanh) + 3 quy tắc chẩn đoán lệch phễu. | **`CP-3` — Telemetry & Control Gate:**<br>☑ GTM Preview + GA4 DebugView: 100% sự kiện chuyển đổi bắn đúng, **0 duplicate**.<br>☑ Meta/TikTok/Google Test Events sạch (deduplication chuẩn nếu có CAPI).<br>☑ GSC & Bing xác minh xong và có dữ liệu.<br>☑ Dashboard đo đủ **KPI 3 tầng** (không chỉ like/view) + ghi nhận kỳ đo AI Mentions đầu tiên. |
| **Phase 4 · Layer 4**<br>Technical On-Page Ops & Shared Handover | **Core (A)** + **Shared (B)** | • `CP-3` Pass<br>• Dữ liệu từ Screaming Frog, GSC, Semrush | 1. **[Core]** Tối ưu kỹ thuật/template hàng loạt Title Tag, Meta Description, Open Graph (fix thiếu/trùng lặp); xử lý soft-404, orphan pages & indexing gaps.<br>2. **[Shared]** Xuất Data Pack hỗ trợ bước `R–S` & Content: Keyword, SERP, Competitor, Search Intent, Citation Gap, gom đánh giá khách hàng.<br>3. **[Shared]** Bàn giao Checklist Entity/AEO Page + danh sách URL ưu tiên cần Content Refresh/Update cho team Content đối tác. | **`CP-4` — On-Page & Handover Gate:**<br>☑ 100% trang trọng yếu có Title/Meta/OG chuẩn kỹ thuật, không trống/trùng lặp.<br>☑ Đã bàn giao Data Pack + AEO/Entity Blueprint cho Đối tác/Team Content.<br>☑ Xác nhận bàn giao hoàn tất (nếu không mua L5 → Go-Live & Control Loop). |
| **Phase 5 · Layer 5**<br>MarTech Integration & AI Agent Workflows *(Optional / Scale)* | **Core (A)** | • `CP-4` Pass<br>• API Keys CRM, Email, Zalo OA | 1. **Fix Data Gaps & Build AEO Data Foundation:** Chuẩn hóa dữ liệu sản phẩm/tri thức & dữ liệu khách hàng CRM (hỗ trợ `S` phân khúc & đo `CAC/CLV/Repeat/NPS`).<br>2. **Connect Workflows:** Nối API Website ↔ CRM ↔ Email (SPF/DKIM/DMARC & trigger) ↔ Zalo OA (Webhook Chatbot lọc lead/ZNS API — không viết kịch bản/phí tin) ↔ Product Feeds.<br>3. **Build or Buy AI Agents:** Triển khai agent tự động audit lỗi SEO/Schema drift, check AI citations định kỳ & báo sớm khi chỉ số lệch.<br>4. **Human-in-the-loop:** Đảm bảo mọi đề xuất/cảnh báo của AI đều có dữ liệu giải thích rõ *(không để thành hộp đen)*. | **`CP-5` — Automation & Ops Gate:**<br>☑ Test end-to-end luồng Lead (Web/Chatbot/Zalo → CRM → Email/ZNS) 100% không rớt data.<br>☑ Domain email đạt xác thực SPF/DKIM/DMARC.<br>☑ AI Agent / Alerting chạy ổn định theo lịch, cảnh báo thử nghiệm đúng kênh & giải thích rõ nguyên nhân.<br>☑ Bàn giao tài liệu kiến trúc & phân quyền vận hành hoàn tất. |

---

### 1.6. Gợi ý Đóng gói Offer (Pre-Pricing Packaging Map)

- **Khối 1 — Quick Win & Audit (`L0` + `L4 Core` + một phần `L1/L2`):** Full Technical/AI/Tracking Audit (`CP-0`) · Indexing & SEO Fixes · Metadata Optimization (`CP-4`) · 3–5 Contextual Internal Links & Schema Validation (Quick-fix `CP-1/CP-2`).
- **Khối 2 — Foundation & Control (`L1` + `L2` + `L3`):** Technical SEO, Render/DOM & CWV (`CP-1`) · AI Crawler Access · **9-Layer Entity & Schema Graph** (`CP-2`) · AEO/AIO/SXO Templates · Full Measurement (GA4/GTM/GSC/Bing/Pixel-CAPI QA) · **KPI 3 Tầng & Diagnostic Control Dashboard** (`CP-3`).
- **Khối 3 — Scale & Automation (`L5` + `L4 Shared`):** AEO Data Foundation · MarTech API Integrations (Web ↔ CRM ↔ Email ↔ Zalo Webhook/ZNS API ↔ Feeds) · CRM Data Segmentation & CAC/CLV/Repeat/NPS Tracking · AI Agents for AEO Monitoring & Anomaly Alerts (`CP-5`) · Shared Research/Keyword/Citation Data Pack.
- **Loại trừ tuyệt đối (Ghi rõ điều khoản hợp đồng ngay tại CP-0):** Chiến lược kinh doanh R–S–T–P, Content Marketing, Evergreen Content, Original Research, Expert Contributions, Video/Creative, Backlink/Digital PR, tạo bài Wikipedia/PR, Social/Community/Review Ops, Paid Ads Media Buying, viết kịch bản Chatbot/duyệt & phí ZNS, Vận hành TMĐT hằng ngày, Thuê & quản lý Agency.

---

### 1.7. Đối chiếu Toàn diện (Zero-Gap Reference Maps)

#### A. 21 Chiến thuật SEO + AEO 2027 (Ma trận Impact × Investment)
- **Quick Impact · Investment − (5):** `1. SEO Opportunities (L4 · Shared)` · `2. Metadata Optimization (L4 · Core)` · `3. Internal Linking (L1 · Core)` · `4. Schema Validation (L2 · Core)` · `5. Indexing Fixes (L1/L4 · Core)`.
- **Quick Impact · Investment + (5):** `6. Content Refresh (L4 · Shared+Out)` · `7. Content Updates (L2/L4 · Shared+Out)` · `8. SEO Fixes (L1/L4 · Core)` · `9. AI Audit (L3/L4 · Core)` · `10. Page Optimization (L1/L2 · Core+Shared)`.
- **Long-Term Impact · Investment + (6):** `11. Technical SEO (L1 · Core)` · `12. Core Web Vitals (L1 · Core)` · `13. AI Visibility (L2/L3/L5 · Core+Out)` · `14. Digital PR (Out)` · `15. Site Architecture (L1 · Core)` · `16. Topical Authority (L4 · Shared+Out)`.
- **Long-Term Impact · Investment − (5):** `17. Citation Analysis (L3/L4 · Core/Shared)` · `18. Entity Optimization (L2 · Core+Out)` · `19. Expert Contributions (Out)` · `20. Original Research (Out)` · `21. Evergreen Content (Out)`.

#### B. 10 Pillars of Modern SEO
1. **Intent by persona** (`SEO/AEO` · `L4` · `Shared`) · 2. **Technical access** (`SEO` · `L1` · `Core`) · 3. **Answer-first pages** (`AEO` · `L2` · `Core + Shared`) · 4. **Brand facts & data** (`SEO/AEO` · `L2` · `Core`) · 5. **Proven expertise** (`SEO/GEO` · `L2` · `Core Author Schema + Out Content/Research`) · 6. **Links & mentions** (`GEO` · `Out`) · 7. **Reviews & community** (`GEO` · `Out Ops + Core Widget/Schema`) · 8. **Fresh, with substance** (`SEO/AEO` · `L2/L4` · `Core Data Hook — không đổi ngày ảo trên trang không thay đổi + Shared Refresh List`) · 9. **Search everywhere** (`SEO/GEO` · `Out + Shared Tech`) · 10. **Measure it all** (`SEO/AEO/GEO` · `L3` · `Core — GSC, Bing AI, GA4 + đo lặp nhiều lần 20+ câu hỏi mua hàng trên 6 AI`).

#### C. 12 Hoạt động On-Page SEO Toolkit (+ 10 Công cụ)
- **Research & Analysis:** Keyword Research (`L4 · Shared`) · Competitor Analysis (`L4 · Shared`) · SERP Analysis (`L4 · Shared`) · Search Intent (`L4 · Shared`) · Meta Description (`L4 · Core — kỹ thuật/template`) · Content Readability (`L4 · Shared Audit / Out Edit`).
- **On-Page Optimization:** Title Tag (`L4 · Core — kỹ thuật/template`) · Heading Structure (`L1/L2 · Core`) · Internal Linking (`L1 · Core`) · Image Optimization (`L1 · Core`) · URL Optimization (`L1 · Core`) · Content Optimization (`Out — viết/sửa nội dung chữ`).
- **Toolchain:** Google Keyword Planner, Semrush, GSC, Surfer SEO, POP, Google Trends, AnswerThePublic, ChatGPT, Grammarly, Screaming Frog.

#### D. 9 Kênh Digital theo Permission (Software Engineer Matrix)

| Kênh Digital | CÓ hỗ trợ kỹ thuật (Permission / API — Core) | KHÔNG làm (Out of Scope) |
| :--- | :--- | :--- |
| **Google SEO** | Technical SEO, DOM & AI Crawlability, 9-Layer Entity/Schema/SXO, CWV, GSC/Bing/AI Tracking | Viết bài SEO, đi backlink, guest post, PR, tạo Wikipedia |
| **Google Ads** | Google Tag/GTM, Enhanced Conversions, GA4 link, Merchant Center Feed | Chạy Ads, đặt giá thầu, quản lý ngân sách |
| **Facebook** | Meta Pixel, Conversion API (CAPI), Domain Verify, Catalog Feed | Xây Fanpage, content, thiết kế, chạy FB Ads |
| **TikTok** | TikTok Pixel, Events API, QA tracking chuyển đổi web | Xây kênh/Shop, quay video, KOC, chạy Ads |
| **Email** | Xác thực domain (SPF/DKIM/DMARC), API trigger tự động từ Web/CRM | Viết nội dung email, chạy chiến dịch thủ công |
| **Zalo** | Tích hợp kỹ thuật Zalo OA, Webhook Chatbot lọc khách, ZNS API, tracking click Zalo | Nội dung OA, viết kịch bản Chatbot, duyệt mẫu & phí ZNS, Zalo Ads, trực chat, Zalo Shop |
| **CRM** | Kiến trúc data, đổ Lead tự động (Web/Zalo/Ads → CRM), phân khúc data, KPI CAC/CLV/Repeat/NPS | Telesale, nhập tay, kịch bản CSKH |
| **TMĐT (Shopee/Lazada/TikTok Shop)** | Đồng bộ feed/tồn kho (nếu có API), UTM attribution & gom báo cáo | Đăng sản phẩm, ads nội sàn, xử lý đơn |
| **Content Marketing** | Khung trang Entity/AEO/AIO/SXO, CMS tối ưu, data keyword/intent, đo chuyển đổi từng bài | Sáng tạo nội dung, viết bài, ảnh/video |

#### E. AI Agents for AEO — 5 Trọng tâm trước khi Scale (`L5`)
1. **Fix Data Gaps** (`Core`) → 2. **Build a Data Foundation** (`Core`) → 3. **Build or Buy** (`Core`) → 4. **Connect Workflows** (`Core`) → 5. **Measure Real Results** (`Core`).

#### F. SOP 2 Luồng Chiến lược Mới: WaaS (`0đ` Dựng Web · `CP-W`) & Agency White-Label 48h (`CP-A`)
- **Luồng WaaS — Dựng Website Mới `0đ` (Thuê bao Nền tảng `2.480.000đ/tháng` · Cam kết 12 tháng · Buyout sau 12 tháng `12.500.000đ`):**
  - *Áp dụng:* Hộ kinh doanh / SME chưa có web hoặc web cũ quá chậm không tối ưu được.
  - *Quy trình (`≤ 1.5 ngày công` nhờ Starter Engine dựng sẵn):* Clone Starter Repo đã chuẩn CWV 95+ Mobile, Schema Graph, `llms.txt` & GA4/GTM → cấu hình Domain/SSL trên tài khoản đứng tên Khách → nạp 5–7 trang cốt lõi (Trang chủ, Giới thiệu, 3–4 Dịch vụ/Sản phẩm, Liên hệ) từ nội dung gốc Khách gửi → bật Bot Zalo báo cáo tuần + khóa quyền `Editor` (tránh cài plugin rác làm sập tốc độ).
  - **`CP-W` Gate:** ☑ PageSpeed Mobile ≥ 90 · ☑ Rich Results Test 0 Critical Errors · ☑ Form/Zalo test bắn chuẩn vào GA4 & thông báo Zalo chủ doanh nghiệp · ☑ Hợp đồng ký rõ quyền sở hữu 100% domain/data và mức phí chuyển giao mua đứt sau 12 tháng.
- **Luồng Agency White-Label — 48h Pitch Audit (Phễu B2B):**
  - *Áp dụng:* Agency SEO / Ads / Branding cần vũ khí kỹ thuật đi chốt khách mới (chỉ 4–6 giờ công chuẩn hóa).
  - *Chính sách giá:* **Ca đầu tiên Miễn phí `0đ`** (Preset `agency_pitch_free`) để chứng minh chất lượng → từ ca thứ 2 tính **`2.814.000đ/ca`** (khấu trừ 100% nếu Agency thắng thầu và giao phần kỹ thuật cho đội triển khai với mức Give–Get chiết khấu `15%–25%` nhờ Agency tự làm PM).
  - **`CP-A` Gate:** ☑ Đã ký NDA bảo mật & không tiếp xúc trực tiếp khách của Agency · ☑ Xuất bản báo cáo 1 trang gắn **Logo của Agency** gồm 5 chỉ số sống còn (Mobile CWV, Crawl/AI Bot block, ảnh chụp ChatGPT/Google AI, lỗi Tracking/Pixel, Top 3 điểm nghẽn) trong đúng 48h.

---

## VIEW 2 — KHÁCH HÀNG / CEO (4 Chương Mạch lạc + 1 Phụ lục Tra cứu)

### Chương 01 · Tại sao cần làm? (Vấn đề & Bài toán ROI)

| Hiện trạng phổ biến ở Doanh nghiệp | Sau khi Chuẩn hóa Hạ tầng & Đo lường |
| :--- | :--- |
| Chạy Ads & làm nội dung nhiều nhưng không biết khách thực đến từ đâu | **Đo chuẩn từng Form, Zalo, Đơn hàng** và nhìn rõ điểm nghẽn phễu bán hàng |
| Website chậm trên Mobile; Google & AI đọc sót thông tin sản phẩm/giá | **Tốc độ tải trang mượt mà, thông tin doanh nghiệp minh bạch** để Google & AI trích dẫn đúng |
| Dữ liệu rời rạc giữa Website, Zalo, CRM — đội Sales dễ bỏ sót khách | **Lead đổ tự động, dữ liệu liên thông** và có cảnh báo sớm khi hệ thống lỗi |

- **Bài toán thực tế cho Ban Giám đốc:** Nếu doanh nghiệp đang chi **30–100 triệu/tháng** cho Quảng cáo & Nội dung nhưng web chậm làm rớt 30–40% khách trước khi kịp xem giá, đo chuyển đổi sai khiến Ads học nhầm tệp hoặc khách hỏi ChatGPT/Google AI không thấy tên công ty — đầu tư 1 lần chuẩn hóa hạ tầng giúp **bịt toàn bộ lỗ rò rỉ ngân sách** cho chính đội Marketing/Sales hiện có.
- **4 Cam kết gỡ rào cản:** Thanh toán chia đợt theo mốc nghiệm thu (`50/50` hoặc `40/30/30`) · Bảo hành kỹ thuật miễn phí **30 ngày** · **Không cần có IT nội bộ** (chúng tôi tự phối hợp) · Sở hữu **100%** tài khoản & dữ liệu.

---

### Chương 02 · Chọn gói Trọn bộ hoặc Ghép Linh hoạt từng Đầu mục

Doanh nghiệp **không bắt buộc triển khai trọn gói** — có thể chọn **Lộ trình trọn bộ** (cho website xây mới/chuẩn hóa tổng thể) hoặc **Chọn linh hoạt À la carte** (cho website đã có SEO/nền tảng sẵn, chỉ đầu tư đúng mảnh ghép đang thiếu — **sàn khởi động chọn lẻ từ `2.814.000đ`**):

> **3 Lối vào Nhẹ nhàng (0 rủi ro):**
> - **Miễn phí `0đ` (trong 24h) — Soi nhanh 5 Chỉ số Sống còn:** Nhận điểm tốc độ Mobile, lỗi chặn Google, **ảnh chụp thật ChatGPT/Google AI đang giới thiệu ai** + trải nghiệm **30 ngày Bot tự động cảnh báo lỗi web qua Zalo**.
> - **Dựng Website Mới `0đ` (Thuê bao Nền tảng WaaS — cho Web cũ chậm / chưa có web):** Miễn phí dựng mới 5–7 trang cốt lõi trên khung chuẩn tốc độ 95+ & AI Search; chỉ trả phí vận hành & giám sát **`2.480.000đ/tháng`** *(cam kết 12 tháng; 100% tên miền & dữ liệu thuộc Doanh nghiệp; có phí chuyển giao mua đứt rõ ràng sau 12 tháng)*.
> - **Gói Phễu Khám Tổng Quát (Chỉ Module 01 · 3–5 ngày):** **`5.940.000đ`** — *Khấu trừ **100% chi phí** nếu doanh nghiệp nâng cấp lên Hướng 2 hoặc Hướng 3 trong vòng 14 ngày.* *(Có riêng **Gói Gọn Hộ kinh doanh** 7 đầu mục cốt lõi: **`18.462.000đ`**).*

#### A. Lộ trình Trọn bộ (Cho Website chuẩn hóa tổng thể)
| Hướng triển khai | Mức đầu tư chuẩn *(chưa VAT)* | Hạng mục Mặc định (Base) | Hạng mục Tùy chọn mở rộng | Phù hợp với doanh nghiệp nào? |
| :--- | :---: | :--- | :--- | :--- |
| **Hướng 1 · Khám & Xử lý Lỗi Nhanh** | **`11.356.000đ`** *(1 lần · 1–2 tuần)* | `M1.1`, `M1.2`, `M2.1`, `M2.2`, `M2.5` | `M2.3`, `M2.4`, `M4.1`, `M6.1`, `M7.3` | Hộ kinh doanh / Website đã vận hành, cần khám tổng thể và xử lý ngay các lỗi đang khiến web chậm, mất hiển thị hoặc Google/AI đọc sót. |
| **Hướng 2 · Nền tảng Chuẩn Google/AI & Đo lường** *(Phổ biến nhất)* | **`35.588.000đ`** *(Gói gọn HKD: `18.462.000đ` · 3–5 tuần)* | `M1.1–M1.2` + `M2.1–M2.5` + `M3.1–M3.3` + `M4.1–M4.2`, `M4.4–M4.5` | `M4.3` *(Ads)*, `M6.1–M6.2`, `M7.1–M7.3`, `M8.1–M8.3` *(Duy trì)* | SME muốn xây nền tảng bài bản, đồng nhất thương hiệu cho Google/AI, tối ưu chuyển đổi Mobile và sở hữu Dashboard đo lường chính xác. |
| **Hướng 3 · Tích hợp Toàn diện & Tự động hóa** | **`50.988.000đ`** *(1 lần · 4–8 tuần)* | Toàn bộ Hướng 2 + `M4.3` (Ads) + `M5.1` (CRM) + `M5.2` (Email) + `M5.3` (Zalo OA/ZNS) + `M5.5` (24/7) | `M5.4`, `M6.1–M6.2`, `M7.1–M7.3`, `M8.1–M8.3` *(Khuyến nghị)* | Doanh nghiệp đã có đội Marketing/Sales ổn định, muốn nối liền dữ liệu Web ↔ CRM ↔ Email ↔ Zalo và tự động hóa giám sát dài hạn. |

#### B. Chọn Linh hoạt theo Mục tiêu / Từng Đầu mục (À la carte — Cho Web ĐÃ có SEO sẵn)
*Không ép theo khuôn gói — đã có phần nào bỏ qua phần đó, chỉ trả tiền cho đúng đầu mục đang thiếu (ngưỡng khởi động từ **`2.814.000đ`**). 6 ví dụ ghép phổ biến:*
- **Nâng cấp Thời kỳ AI (ChatGPT · Gemini · Google AI):** `11.520.000đ – 14.634.000đ` *(4–5 mục · 5–8 ngày · bỏ mục dữ liệu cấu trúc nếu đã có sẵn)*
- **Đo lường, Sạch Ads & Dashboard:** `13.904.000đ` *(5 mục · 5–8 ngày)*
- **Tăng tốc Mobile & Chốt khách:** `8.856.000đ` *(3 mục · 4–7 ngày)*
- **Tự động hóa CRM · Email · Zalo OA:** `Từ 2.814.000đ / kênh` · Combo 3 kênh `10.692.000đ`
- **Dữ liệu & Dàn ý AI cho Đội Content:** `6.900.000đ – 8.856.000đ` *(2–3 mục · 4–6 ngày)*
- **Mở rộng Đa chi nhánh / Đa ngôn ngữ:** `Từ 3.460.000đ` *(3–6 ngày)*

- **Bảo trì & Đồng hành Hằng tháng (Module 08 — Tùy chọn, không bắt buộc):** **`2.480.000đ / tháng`** *(Gói An Tâm)* · **`4.920.000đ / tháng`** *(Gói Tăng Trưởng SME trọn bộ `M8.1–M8.3`)* · Ưu đãi thêm `5% / 10% / 15%` khi thanh toán kỳ `3 / 6 / 12` tháng.

#### Bảng So sánh Nhanh 3 Hướng, Thời gian & Chi phí Chuẩn

| Hạng mục so sánh | Hướng 1 (Khám & Sửa nhanh) | Hướng 2 (Nền tảng & Đo lường) | Hướng 3 (Tích hợp & Tự động hóa) |
| :--- | :---: | :---: | :---: |
| **Chi phí đầu tư chuẩn (1 lần, chưa VAT)** | **`11.356.000đ`** | **`35.588.000đ`** *(Gói gọn HKD: `18.462.000đ`)* | **`50.988.000đ`** |
| **Thời gian triển khai dự kiến** | **1–2 tuần** | **3–5 tuần** | **4–8 tuần** |
| **Lịch thanh toán theo mốc nghiệm thu** | 2 đợt (`50% / 50%`) | 3 đợt (`40% / 30% / 30%`) | 3 đợt (`40% / 30% / 30%`) |
| Khám tổng quát lỗi Website, AI & chốt số liệu gốc (Module 01) | ✓ | ✓ | ✓ |
| Dọn lỗi trang hỏng, sửa tiêu đề/ảnh chia sẻ & dữ liệu cơ bản | ✓ | ✓ | ✓ |
| Tăng tốc Mobile & mở đường cho Google/AI đọc toàn bộ nội dung (Module 02) | Lỗi ưu tiên | Toàn diện ✓ | Toàn diện ✓ |
| Đồng nhất thương hiệu, dữ liệu giá/FAQ & bố cục tăng chuyển đổi (Module 03) | — | ✓ | ✓ |
| Đo chính xác Lead/Đơn hàng, Ads & Dashboard trực tuyến (Module 04) | Kiểm tra lỗi | Dựng trọn gói ✓ | Dựng trọn gói ✓ |
| Kết nối tự động CRM · Email · Zalo · TMĐT & Cảnh báo 24/7 (Module 05) | — | Tùy chọn | ✓ |
| Duy trì & Đồng hành kỹ thuật hằng tháng sau bàn giao (Module 08) | Tùy chọn | Tùy chọn | Khuyến nghị |

---

---

### Chương 03 · Cách Triển khai, Phối hợp & Cam kết An toàn

#### 3.1. Phối hợp Cộng hưởng & Nguyên tắc Cam kết

#### A. Phân vai giữa 2 bên
| Đội ngũ Kỹ thuật đảm nhận ("Hạ tầng & Đo lường") | Doanh nghiệp / Agency của bạn đảm nhận ("Chiến lược, Nội dung & Vận hành") |
| :--- | :--- |
| • Tối ưu kỹ thuật Website, tốc độ Mobile & khả năng đọc của Google / AI | • Chốt nhóm khách hàng mục tiêu, định vị thương hiệu, giá & chính sách bán hàng |
| • Chuẩn hóa dữ liệu thương hiệu, hiển thị giá/FAQ & bố cục tăng chuyển đổi | • Viết bài SEO, nội dung FAQ/Case study, thiết kế hình ảnh, quay dựng video |
| • Thiết lập hệ thống đo lường đa kênh, dữ liệu sạch cho Ads & Dashboard trực tuyến | • Truyền thông bên ngoài (PR báo chí, backlink, Wikipedia, cộng đồng, đánh giá) |
| • Tích hợp kỹ thuật CRM / Email / Zalo / Tự động hóa theo quyền được cấp | • Vận hành mạng xã hội (FB, TikTok, Threads, YouTube), kịch bản Chatbot/phí ZNS & sàn TMĐT |
| • Cung cấp dữ liệu từ khóa & khung chuẩn giúp đội nội dung/sales làm việc đúng hướng | • Lập kế hoạch, ngân sách & trực tiếp chạy Ads (Google, Meta, TikTok, Zalo) & chốt đơn |

- **Vị trí trong bức tranh Marketing doanh nghiệp:** Doanh nghiệp giữ trọn phần *Nghiên cứu khách hàng, Định vị thương hiệu, Nội dung & Chạy Ads* · Đội ngũ kỹ thuật xây trọn phần *Hạ tầng Tìm kiếm Google/AI (Module 1–3), Hệ thống Đo lường & Kiểm soát hiệu quả (Module 4) và Kết nối CRM/Zalo tự động (Module 5)*.

#### B. Nguyên tắc Cam kết & Kỳ vọng Minh bạch
- **Cam kết 100% đầu ra kỹ thuật kiểm chứng được:** Tốc độ tải trang, khả năng đọc của Google/AI, 0 lỗi kiểm định dữ liệu cấu trúc, đo lường chính xác không đếm trùng và các luồng tích hợp vận hành thực.
- **Kỳ vọng thực tế về Thứ hạng & Doanh số:** Thứ hạng từ khóa và doanh thu là kết quả cộng hưởng giữa *Hạ tầng kỹ thuật (đội ngũ kỹ thuật)* + *Chất lượng nội dung, uy tín truyền thông bên ngoài, giá bán và năng lực chốt đơn (Doanh nghiệp / Agency)* — do đó chúng tôi không bán "cam kết top ảo" kiểu SEO cũ.

---

#### 3.2. Khởi động Nhẹ nhàng (Không cần IT), Bảo hành 30 ngày & Lộ trình 4 Bước

#### A. Doanh nghiệp cần chuẩn bị (3 việc gọn nhẹ — Không cần có IT nội bộ)
1. **Không cần có nhân sự IT riêng:** Chỉ cần kết nối nhóm Zalo 15 phút với bên làm web cũ hoặc người giữ tài khoản, chúng tôi tự hướng dẫn cấp quyền từng bước.
2. **Cung cấp thông tin gốc của thương hiệu** (tên chuẩn, bảng giá, thông số, chính sách, FAQ thực tế).
3. **1 người đại diện duyệt mẫu** (CEO hoặc nhân sự Marketing) để duyệt bố cục trang và tiếp nhận Dashboard bàn giao.

#### B. Cam kết An toàn Kỹ thuật, Quyền sở hữu & Bảo hành 30 ngày
- **Chỉ xin đúng quyền cần thiết:** Không can thiệp vào dữ liệu tài chính hay tài khoản nằm ngoài phạm vi đã thống nhất.
- **100% tài sản thuộc Doanh nghiệp:** Toàn bộ tài khoản Google, dữ liệu đo lường, mã nguồn và cấu hình đều nằm trên tài sản của Doanh nghiệp.
- **Sao lưu, kiểm thử riêng & Bảo hành 30 ngày:** Luôn sao lưu toàn bộ trước khi chỉnh sửa, kiểm thử trên bản nháp riêng trước khi cập nhật web đang chạy và bảo hành kỹ thuật miễn phí **30 ngày** sau bàn giao.

#### C. Lộ trình Triển khai 4 Bước
1. **Bước 1 — Khám tổng quát & Chốt số liệu gốc (Module 1):** Tiếp nhận quyền truy cập an toàn, chạy kiểm tra toàn diện lỗi Website/AI/đo lường và chốt bảng số liệu mốc.
2. **Bước 2 — Xây dựng Nền tảng & Nhận diện Thương hiệu (Module 2 & 3):** Tăng tốc độ Mobile, dọn lỗi Google/AI, đồng nhất nhận diện thương hiệu và tối ưu khung trang chuyển đổi.
3. **Bước 3 — Thiết lập Đo lường & Bàn giao Dashboard (Module 4):** Chuẩn hóa đo lường từng chuyển đổi thực, kiểm thử dữ liệu Ads và bàn giao Dashboard theo dõi trực tuyến.
4. **Bước 4 — Mở rộng Tích hợp & Đồng hành Định kỳ (Module 5, 7 & 8):** Nối dữ liệu CRM/Email/Zalo, mở rộng đa chi nhánh/đa ngôn ngữ và duy trì giám sát định kỳ theo nhu cầu tăng trưởng.

---

---

### Chương 04 · Hỏi đáp Nhanh & Bước tiếp theo

#### 4.1. Câu hỏi Thường gặp

1. **Chưa có team Content hoặc chưa chạy Ads thì làm hạ tầng trước có bị lãng phí không?**
   Không. Làm sạch nền tảng kỹ thuật và đo lường trước giúp website hết lỗi chặn Google/AI và có sẵn khung chuẩn — nhờ đó khi bạn bắt đầu viết bài hoặc thuê Agency chạy Ads sẽ không bị thất thoát dữ liệu hay lãng phí ngân sách.
2. **Triển khai có làm gián đoạn website hoặc ảnh hưởng quảng cáo đang chạy không?**
   Không. Mọi thay đổi đều được sao lưu đầy đủ và kiểm thử cẩn thận trên môi trường thử nghiệm riêng trước khi áp dụng lên website đang hoạt động.
3. **Website tự code, WordPress cũ hoặc Haravan/Shopify có triển khai được không?**
   Có. Đội ngũ kỹ thuật hỗ trợ đa nền tảng chỉ cần được cấp quyền truy cập phù hợp; mọi giới hạn đặc thù của nền tảng hiện tại (nếu có) sẽ được chỉ rõ ngay tại bước Khám tổng quát (Module 01).
4. **Sau khi bàn giao, doanh nghiệp có bị phụ thuộc kỹ thuật hay bắt buộc đóng phí duy trì không?**
   Không bắt buộc. 100% tài khoản, mã nguồn và dữ liệu đo lường thuộc sở hữu của Doanh nghiệp và được bàn giao tài liệu vận hành. Gói duy trì định kỳ (Module 08) chỉ là tùy chọn nếu bạn muốn đội ngũ tiếp tục giám sát liên tục.
5. **Bao lâu hoàn tất kỹ thuật và bao lâu thấy chuyển biến trên Google / AI Search?**
   Phần kỹ thuật và đo lường hoàn tất trong **1–8 tuần** tùy Hướng lựa chọn (tốc độ tải trang, hiển thị giá/FAQ và hệ thống đo lường thấy ngay sau bàn giao). Google và các công cụ AI thường cần thêm vài tuần đến vài tháng để thu thập lại toàn bộ tín hiệu mới, cộng hưởng cùng nhịp cập nhật nội dung của Doanh nghiệp.
6. **Công ty tôi không có nhân sự IT nội bộ và không rành kỹ thuật thì có làm được không?**
   Hoàn toàn được. Bạn chỉ cần tạo 1 nhóm Zalo ngắn kết nối chúng tôi với bên thiết kế web cũ hoặc người đang giữ tài khoản, đội ngũ sẽ chủ động hướng dẫn lấy quyền và gửi báo cáo nghiệm thu bằng video dễ hiểu.

---

#### 4.2. Bắt đầu Miễn phí trong 24h — Nhận Bản Soi 5 Chỉ số (0đ) & Báo giá chi tiết

Để nhận **Bản soi nhanh 5 chỉ số + ảnh chụp ChatGPT/Google AI miễn phí (0đ)** và bảng báo giá sát nhất với hiện trạng, Doanh nghiệp chỉ cần gửi trước **3 thông tin ngắn** qua Zalo hoặc Email:
1. **Đường dẫn Website** (hoặc nhắn "Chưa có web" nếu quan tâm gói Dựng Web mới `0đ`).
2. **Mục tiêu hoặc Gói quan tâm** (Nhận Bản Soi 5 chỉ số 0đ · Dựng Web mới 0đ · Chọn lẻ từ `2.814.000đ` · Trọn bộ Hướng 1/2/3).
3. **Các kênh đang vận hành** (Google/Meta/TikTok Ads, Zalo OA, CRM, Email…).

---

### Phụ lục Tra cứu Chuyên sâu (Dành cho Ban Giám đốc / Marketing / IT)

#### Phụ lục A — Bản đồ 8 Nhóm Giải pháp & Nền tảng Hỗ trợ

**Mục tiêu chung:** *Tìm thấy trên Google · Được trích dẫn bởi AI (ChatGPT, Gemini, Perplexity, Claude, Copilot) · Đo lường chính xác từng khách hàng chuyển đổi*

| Module | Tên phân tầng | Phạm vi | Kết quả thực tế doanh nghiệp nhận được |
| :---: | :--- | :--- | :--- |
| **01** | **Khám Tổng Quát & Chẩn Đoán Hiện Trạng** | Khởi tạo (`M1.1–M1.2`) | • Tìm ra chính xác các lỗi đang khiến Website chậm, mất hiển thị hoặc AI đọc sót thông tin<br>• Phát hiện chỗ đang đo sai/đếm trùng khách hỏi & chốt Bảng số liệu gốc để đối chứng trước–sau |
| **02** | **Nền tảng Kỹ thuật Website & Khả năng Đọc Google/AI** | Nền tảng Web (`M2.1–M2.5`) | • Website sạch lỗi hỏng trang, tải nhanh mượt trên điện thoại, danh mục & đường dẫn dễ tìm<br>• Google và AI đọc đúng toàn bộ sản phẩm, bảng giá; link chia sẻ Zalo/Facebook hiển thị đẹp |
| **03** | **Nhận diện Thương hiệu & Trải nghiệm Chuyển đổi** | Hiển thị AI & Bán hàng (`M3.1–M3.3`) | • Thương hiệu đồng nhất trên Website & Google Maps; Google hiển thị nổi bật giá, sao đánh giá, FAQ<br>• Bố cục trang dịch vụ/bán hàng rõ ràng trên Mobile, tăng niềm tin để nhiều khách bấm hỏi mua |
| **04** | **Đo lường Đa kênh & Kiểm soát Hiệu quả** | Đo lường & Báo cáo (`M4.1–M4.5`) | • Đo chính xác từng Form, Gọi điện, Zalo, Đơn hàng (không đếm trùng), cấp dữ liệu sạch cho đội Ads<br>• Theo dõi thương hiệu trên 6 nền tảng AI + Dashboard trực tuyến chỉ rõ điểm nghẽn phễu bán hàng |
| **05** | **Tích hợp Kênh & Tự động hóa** | Mở rộng theo kênh (`M5.1–M5.5`) | • Chọn lẻ theo nhu cầu: Đổ Lead về CRM · Email vào Inbox · Kết nối Zalo OA/ZNS · Đồng bộ hàng hóa/TMĐT<br>• Hệ thống giám sát tự động 24/7: báo ngay qua Zalo/Email/Slack khi web lỗi hoặc tụt hiển thị |
| **06** | **Dữ liệu Từ khóa & Khung chuẩn cho Đội Nội dung** | Phối hợp Nội dung (`M6.1–M6.2`) | • Bàn giao bộ từ khóa khách hay tìm, phân tích đối thủ & nhận xét khách hàng cho team Marketing<br>• Bàn giao khung dàn ý chuẩn AI & danh sách các bài cũ đang tụt khách cần cập nhật *(KH tự viết)* |
| **07** | **Mở rộng Chuyên biệt: Đa chi nhánh, Đa ngôn ngữ & Trang đích** | Mở rộng đặc thù (`M7.1–M7.3`) | • Tối ưu hiển thị Google Maps cho hệ thống nhiều chi nhánh · Website đa ngôn ngữ (Việt/Anh…)<br>• Trang đích chạy chiến dịch tải tức thì trên Mobile & khóa bảo mật an toàn không chặn nhầm Google/AI |
| **08** | **Bảo trì, Giám sát & Đồng hành Định kỳ** | Duy trì hằng tháng (`M8.1–M8.3`) | • Kiểm tra & sửa kịp thời lỗi phát sinh khi web đăng bài mới hoặc chỉnh sửa giao diện<br>• Đo lại hiển thị AI, gửi báo cáo tăng trưởng tháng & hỗ trợ gắn đo lường cho chiến dịch mới |
| **✕** | **Phần Doanh nghiệp / Agency phụ trách** | Ngoài phạm vi | • Chiến lược kinh doanh, viết bài Content, thiết kế ảnh/quay dựng Video, đi Backlink, PR báo chí & MXH<br>• Chạy ngân sách Ads, viết kịch bản Chatbot & phí gửi tin ZNS, vận hành sàn TMĐT, chốt Sales & thuê Agency |

**Hệ sinh thái & Nền tảng hỗ trợ (chỉ cần cấp quyền truy cập):**
- **Website & CMS:** WordPress · Shopify · Haravan · Webflow · Website tự phát triển (Next.js, React, PHP, Custom…)
- **Tìm kiếm & AI:** Google Search · Google AI Overviews · Bing · ChatGPT · Gemini · Perplexity · Claude · Copilot
- **Đo lường & Kết nối:** GA4 · Google Tag Manager · Search Console · Pixel Ads (Google/Meta/TikTok) · CRM · Email · Zalo OA

---

#### Phụ lục B — Chi tiết 28 Đầu mục & Bằng chứng Nghiệm thu

> Mỗi hạng mục là **1 kết quả cụ thể, độc lập** (dễ chọn theo nhu cầu) đi kèm **cách doanh nghiệp tự kiểm tra trong 30 giây** bằng **công cụ công khai bên thứ 3**.

#### Module 01 — Khám Tổng Quát & Chẩn Đoán Hiện Trạng
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M1.1** | **Báo cáo chẩn đoán lỗi Website đang chặn Google & AI** — Chỉ rõ nguyên nhân web chậm, trang lỗi hoặc AI đọc sót sản phẩm/giá | `Core Bắt buộc` | Đối chiếu trực tiếp danh sách trang lỗi và điểm tốc độ trong báo cáo với số liệu thực tế trên Google | Google Search Console, PageSpeed Insights | Đủ danh sách lỗi theo mức ưu tiên (Nghiêm trọng → Nhẹ) kèm bằng chứng trực tiếp |
| **M1.2** | **Kiểm tra lỗ hổng đo lường & chốt Bảng số liệu gốc (Baseline)** — Tìm chỗ đang đo sai/đếm trùng khách hỏi & lưu mốc trước khi làm | `Core Bắt buộc` | Xem bảng mốc tốc độ, lượt truy cập, tình trạng tracking và ảnh chụp câu trả lời AI trước tối ưu để đối chứng sau này | Tag Assistant, GA4, ChatGPT/Gemini/Perplexity | Đủ bộ chỉ số mốc trước triển khai làm căn cứ nghiệm thu kết quả sau dự án |

#### Module 02 — Nền tảng Kỹ thuật Website & Khả năng Đọc Google/AI
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M2.1** | **Dọn sạch lỗi trang hỏng, chuyển hướng & danh mục trang cho Google** — Xử lý lỗi 404/5xx, trang trùng lặp và cập nhật sơ đồ trang tự động | `Core Bắt buộc` | Mở trực tiếp `domain/sitemap.xml` và vào mục *Lập chỉ mục (Pages)* trên Google Search Console xem lỗi giảm về 0 | Google Search Console, Screaming Frog | 0 lỗi trang hỏng nghiêm trọng ở các trang bán hàng chính; sơ đồ trang sạch |
| **M2.2** | **Mở đường cho Google & AI đọc đúng toàn bộ sản phẩm, bảng giá** — Không bị chặn bởi tường lửa hay ẩn nội dung sau mã phức tạp | `Core Bắt buộc` | Mở `domain/robots.txt` + chuột phải *Xem nguồn trang* tìm tên dịch vụ/bảng giá thấy hiển thị rõ dạng chữ | Trình duyệt (*Xem nguồn trang*), GSC | Không chặn Google và các công cụ AI lớn; toàn bộ nội dung chính đọc được trực tiếp |
| **M2.3** | **Tổ chức cấu trúc danh mục, đường dẫn & liên kết nội bộ** — Giúp khách và Google đi thẳng tới trang dịch vụ/sản phẩm trọng điểm | `Core theo Nhu cầu` | Mở trang chính kiểm tra tiêu đề rõ ràng, đường dẫn gọn đẹp và các bài liên quan đều có link dẫn về trang bán hàng | Detailed SEO Extension, Google Search Console | 0 liên kết nội bộ bị gãy; mỗi trang dịch vụ chính có đủ 3–5 liên kết ngữ cảnh trỏ về |
| **M2.4** | **Tăng tốc độ tải trên điện thoại & tối ưu hình ảnh** — Rút ngắn thời gian chờ mở trang để giảm tỷ lệ khách thoát sớm trên Mobile | `Core theo Nhu cầu` | Dán link trang chủ & trang sản phẩm vào công cụ đo tốc độ của Google (tab Di động) để so điểm trước–sau | **Google PageSpeed Insights**, Chrome Lighthouse | Tốc độ Mobile đạt ngưỡng xanh của Google **hoặc cải thiện ≥20% so với mốc gốc** |
| **M2.5** | **Tối ưu tiêu đề, mô tả trên Google & ảnh chia sẻ Zalo/Facebook** — Sửa lỗi cắt chữ, trùng lặp tiêu đề và hiển thị đẹp khi gửi link cho khách | `Core theo Nhu cầu` | Dán thử link trang chính vào khung chat Zalo/Facebook thấy hiện đúng ảnh đại diện + tiêu đề gọn đẹp | Facebook Sharing Debugger, OpenGraph.xyz | 100% trang trọng yếu đủ tiêu đề/mô tả chuẩn, không trùng lặp, ảnh chia sẻ hiển thị đúng |

#### Module 03 — Nhận diện Thương hiệu & Trải nghiệm Chuyển đổi
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M3.1** | **Đồng nhất nhận diện thương hiệu trên Website & Google Maps** — Giúp Google & AI nhận diện đúng doanh nghiệp, không nhầm với đối thủ | `Core Bắt buộc` | Tìm tên thương hiệu trên Google/Maps đối chiếu tên chuẩn, địa chỉ, hotline và hồ sơ liên kết khớp 100% với Website | Google Business Profile, Schema Validator | Thông tin thương hiệu đồng nhất tuyệt đối giữa Website, Google Maps & các hồ sơ chính chủ |
| **M3.2** | **Gắn dữ liệu cấu trúc hiển thị nổi bật giá, đánh giá sao & FAQ** — Chuẩn hóa dữ liệu dịch vụ, sản phẩm, đánh giá và tác giả cho Google đọc | `Core Bắt buộc` | Tự dán link trang mẫu vào công cụ kiểm định của Google thấy báo hợp lệ và **không có lỗi đỏ** | **Google Rich Results Test**, **Schema.org Validator** | **0 lỗi nghiêm trọng**; 100% giá bán, đánh giá & FAQ khớp đúng thông tin hiển thị trên trang |
| **M3.3** | **Chuẩn hóa bố cục trang bán hàng dễ đọc trên Mobile & dễ chốt khách** — Có tóm tắt đầu trang, bảng giá dạng chữ, Review uy tín, nút CTA nổi bật & cập nhật ngày theo thay đổi thật (không đổi ngày ảo) | `Core theo Nhu cầu` | Mở trang trên điện thoại: đọc rõ tóm tắt đầu trang, bôi đen copy được chữ trong bảng giá, bấm thử nút Gọi/Zalo mượt | Kiểm tra thực tế trên điện thoại (iOS/Android) | Đối tác duyệt giao diện mẫu; bảng giá/thông số hiển thị dạng chữ rõ ràng; ngày cập nhật theo dữ liệu thật |

#### Module 04 — Đo lường Đa kênh & Kiểm soát Hiệu quả
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M4.1** | **Sửa lỗi mất/sai số liệu & kết nối chuẩn công cụ thống kê Google, Bing** — Dọn sạch lỗi đếm trùng lượt xem và mở báo cáo tìm kiếm Bing/AI | `Core Bắt buộc` | Lướt thử 2 trang trên web → mở *GA4 Realtime* thấy ghi nhận đúng 1 lượt truy cập; kiểm tra GSC & Bing có số liệu | Google Tag Assistant, GA4 Realtime, GSC, Bing Webmaster | Số liệu truy cập sạch, không đếm trùng; Google Search Console & Bing hoạt động ổn định |
| **M4.2** | **Đo chính xác từng khách hỏi mua (Form, Gọi điện, Zalo, Đơn hàng)** — Ghi nhận đúng từng chuyển đổi thực và phân biệt khách hàng tiềm năng chất lượng | `Core Bắt buộc` | Tự điền 1 Form + bấm nút Gọi/Zalo trên web → mở màn hình kiểm tra trực tiếp thấy mỗi thao tác nhảy lên **đúng 1 lần** | GTM Preview, **GA4 DebugView** | 100% điểm chạm chuyển đổi hoạt động chuẩn xác, **0 đếm trùng**, đủ thông tin phân loại Lead |
| **M4.3** | **Gắn & kiểm tra dữ liệu đo lường cho đội chạy Quảng cáo (Google · Meta · TikTok)** — Chọn lẻ theo kênh đang chạy giúp Ads học đúng tệp *(không chạy Ads)* | `Add-on theo kênh` | Mở mục *Kiểm tra sự kiện (Test Events)* trên trình quản lý Ads rồi gửi Form test → thấy tín hiệu báo xanh, không bắn đúp | Tag Assistant, **Meta Test Events**, **TikTok Pixel Helper** | 100% kênh đăng ký vượt qua bài test sạch lỗi, không ghi nhận trùng đơn |
| **M4.4** | **Theo dõi thương hiệu xuất hiện trên 6 nền tảng AI** — Kiểm tra lặp nhiều lần bộ 20+ câu hỏi khách hay hỏi mua trên ChatGPT, Gemini, Perplexity, Claude, Copilot & Google AI (loại sai số ngẫu nhiên của AI) | `Core theo Nhu cầu` | Chọn ngẫu nhiên 3 câu hỏi trong danh sách tự gõ vào ChatGPT/Gemini/Perplexity và đối chiếu với bảng kết quả bàn giao | ChatGPT, Gemini, Perplexity, Claude, Copilot, Google AI | Đủ bộ 20+ câu hỏi mua hàng đo lặp nhiều lần + bảng đo kỳ đầu trên đủ 6 nền tảng AI kèm ảnh chụp bằng chứng |
| **M4.5** | **Bảng điều khiển (Dashboard) trực tuyến theo dõi hiệu quả & điểm nghẽn phễu** — Hợp nhất lượt tìm kiếm, AI, Lead, chi phí/giá trị khách và cảnh báo nghẽn *Xem / Hỏi / Mua* | `Core Bắt buộc` | Mở link Dashboard trực tiếp bất cứ lúc nào, đổi khoảng ngày (7/30 ngày) thấy số liệu tự cập nhật live | **Google Looker Studio** (cập nhật trực tiếp) | Dashboard chạy live không lỗi, đủ chỉ số thực (không chỉ view ảo) & bàn giao toàn quyền sở hữu |

#### Module 05 — Tích hợp Kênh & Tự động hóa *(Chọn lẻ từng kênh đang dùng)*
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M5.1** | **Đổ khách hàng tiềm năng (Lead) tự động về CRM & phân nhóm dữ liệu** — Khách từ Web/Ads/Zalo chảy thẳng vào CRM kèm nguồn khách, tính chi phí & giá trị vòng đời | `Add-on theo kênh` | Gửi 1 Form thử trên Web → sau 30 giây mở CRM thấy tự tạo đúng 1 hồ sơ khách đủ thông tin & nguồn đến | CRM thực tế của Doanh nghiệp, Looker Studio | 100% Lead đổ về CRM không rớt hay trùng lặp; lưu đủ nguồn khách & chỉ số khách hàng |
| **M5.2** | **Chuẩn hóa Email vào hộp thư chính (hạn chế Spam) & gửi xác nhận tự động** — Xác thực tên miền gửi mail và tự động gửi phản hồi khi khách điền form *(không viết nội dung mail)* | `Add-on theo kênh` | Gõ tên miền vào `mxtoolbox.com` thấy báo đạt chuẩn xanh; điền thử Form nhận ngay email vào **Hộp thư chính (Inbox)** | **MXToolbox**, Mail-Tester, Google Postmaster | Tên miền đạt chuẩn xác thực gửi mail; email tự động bắn đúng điều kiện & vào hộp thư chính |
| **M5.3** | **Kết nối kỹ thuật Zalo OA: Chatbot lọc khách & thông báo ZNS tự động** — Nối luồng dữ liệu khách từ Zalo về CRM & bắn thông báo tự động *(không viết kịch bản/phí ZNS)* | `Add-on theo kênh` | Dùng SĐT thật thao tác thử luồng Web/Zalo → nhận đúng tin thông báo và thấy thông tin khách tự chảy về CRM | Zalo OA Quản trị, Nhật ký gửi ZNS, CRM | Luồng kết nối Web/Zalo → CRM → ZNS chạy thông suốt 100%, không thất thoát thông tin |
| **M5.4** | **Đồng bộ danh mục sản phẩm sang Google/Facebook & đo hiệu quả sàn TMĐT** — Tự động cập nhật giá/tồn kho lên kênh quảng cáo & gắn mã đo nguồn khách từ sàn *(không vận hành sàn)* | `Add-on theo kênh` | Mở Google Merchant Center / Meta Catalog thấy danh sách sản phẩm khớp giá không lỗi đỏ; xem nguồn sàn trên Dashboard | **Google Merchant Center**, Meta Commerce, Looker | Dữ liệu sản phẩm đồng bộ tự động không lỗi từ chối kỹ thuật; nguồn traffic từ sàn đo chuẩn |
| **M5.5** | **Giám sát hệ thống tự động 24/7 & cảnh báo sự cố sớm** — Tự động quét lỗi trang, lỗi dữ liệu và báo ngay qua Zalo/Email/Slack kèm giải thích nguyên nhân rõ ràng | `Add-on theo kênh` | Chạy 1 bài test giả lập lỗi → nhận ngay tin nhắn cảnh báo ghi rõ trang bị lỗi, lý do và cách xử lý | Kênh nhận cảnh báo (Zalo / Email / Slack) | Hệ thống chạy ổn định đúng lịch; cảnh báo thử nghiệm rõ ràng, minh bạch (không mơ hồ) |

#### Module 06 — Dữ liệu Từ khóa & Khung chuẩn cho Đội Nội dung *(Phối hợp)*
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M6.1** | **Bộ dữ liệu từ khóa khách hay tìm, phân tích đối thủ & nhận xét khách hàng** — Cung cấp dữ liệu thị trường sạch để đội Marketing chọn đúng chủ đề ra khách | `Phối hợp (Shared)` | Mở file Google Sheets kiểm tra đủ bảng từ khóa theo nhu cầu mua, điểm mạnh/yếu đối thủ & cột ưu tiên làm trước | Google Sheets (dữ liệu từ Google & công cụ phân tích) | Dữ liệu lọc sạch trùng lặp, phân nhóm rõ theo nhu cầu mua và đã bàn giao hướng dẫn sử dụng |
| **M6.2** | **Khung dàn ý bài chuẩn AI & danh sách bài cũ đang tụt khách cần cập nhật** — Bàn giao mẫu trình bày chuẩn để đội Content tự viết bài hiệu quả hơn | `Phối hợp (Shared)` | Mở tài liệu thấy mẫu dàn ý có sẵn ví dụ minh họa + danh sách các trang đang giảm lượt xem kèm lý do cần sửa | Tài liệu khung chuẩn (Docs/Notion), Bảng đối chiếu GSC | Đủ mẫu dàn ý + danh sách ưu tiên cập nhật; đội Content của Doanh nghiệp xác nhận áp dụng được ngay |

#### Module 07 — Mở rộng Chuyên biệt: Đa chi nhánh, Đa ngôn ngữ & Trang đích *(Add-on Đặc thù)*
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M7.1** | **Tối ưu tìm kiếm địa phương (Google Maps) cho hệ thống nhiều chi nhánh** — Xây trang riêng từng chi nhánh và đồng bộ thông tin hiển thị chính xác trên bản đồ | `Add-on Đặc thù` | Tìm từng chi nhánh trên Google Maps đối chiếu địa chỉ, giờ mở cửa, hotline & kiểm tra trang chi nhánh trên Google | **Google Maps / GBP**, Google Rich Results Test | 100% chi nhánh hiển thị khớp thông tin với Google Maps và đạt 0 lỗi dữ liệu địa điểm |
| **M7.2** | **Chuẩn hóa Website đa ngôn ngữ (Việt / Anh / Quốc tế)** — Giúp khách ở từng thị trường thấy đúng phiên bản ngôn ngữ trên Google mà không bị lẫn lộn | `Add-on Đặc thù` | Chuyển đổi ngôn ngữ trên website + dán link vào công cụ kiểm tra đa ngôn ngữ thấy xác nhận liên kết 2 chiều hợp lệ | Công cụ kiểm tra đa ngôn ngữ (Merkle), GSC | Không xung đột ngôn ngữ giữa các phiên bản; từng ngôn ngữ hiển thị đúng thị trường mục tiêu |
| **M7.3** | **Trang đích chạy chiến dịch tải tức thì & Khóa bảo mật Website chuẩn Google/AI** — Tối ưu trang đích tăng tỷ lệ chốt khách & bảo mật HTTPS không chặn nhầm Google/AI | `Add-on Đặc thù` | Mở trang đích trên điện thoại bấm thử nút đăng ký + kiểm tra điểm bảo mật tên miền và tốc độ tải | **Qualys SSL Labs**, PageSpeed Insights, Cloudflare | Chứng chỉ bảo mật đạt hạng `A/A+`, trang đích tải nhanh trên Mobile, không chặn nhầm Google/AI |

#### Module 08 — Bảo trì, Giám sát & Đồng hành Định kỳ *(Tùy chọn sau bàn giao)*
| ID | Hạng mục & Kết quả bàn giao | Phân loại | Cách khách tự kiểm tra (30 giây) | Công cụ kiểm chứng | Tiêu chí Nghiệm thu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **M8.1** | **Kiểm tra sức khỏe Website & vá lỗi phát sinh hằng tháng** — Xử lý kịp thời trang hỏng, tụt tốc độ hoặc vỡ hiển thị khi doanh nghiệp đăng bài/đổi giao diện | `Duy trì Định kỳ` | Xem báo cáo sức khỏe website hằng tháng & đối chiếu trực tiếp trên Google Search Console | Google Search Console, PageSpeed Insights | Xử lý 100% lỗi kỹ thuật phát sinh trong kỳ; giữ vững tốc độ & độ sạch của hệ thống |
| **M8.2** | **Đo lại hiển thị trên 6 nền tảng AI & Báo cáo tăng trưởng hằng tháng** — Cập nhật biến động tìm kiếm Google/AI và đề xuất điểm cần điều chỉnh cho tháng tới | `Duy trì Định kỳ` | Mở Dashboard Looker Studio xem biểu đồ so sánh theo tháng (Lượt tìm kiếm + AI + Khách hỏi + Đề xuất) | **Looker Studio**, 6 Nền tảng AI | Đủ báo cáo đối chiếu tháng trước–tháng này kèm danh sách việc ưu tiên cho kỳ tiếp theo |
| **M8.3** | **Hỗ trợ gắn đo lường cho chiến dịch mới & cập nhật theo thay đổi Google/AI** — Phản hồi kỹ thuật theo cam kết (SLA) khi doanh nghiệp mở chiến dịch/trang mới | `Duy trì Định kỳ` | Xem nhật ký các yêu cầu đã xử lý trong tháng + kiểm tra sự kiện đo lường mới hoạt động chuẩn | Nhật ký hỗ trợ (Changelog), GA4 DebugView | Phản hồi đúng thời gian cam kết; 100% điểm đo lường mới hoạt động chính xác |

---
