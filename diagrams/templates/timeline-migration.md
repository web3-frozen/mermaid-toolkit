## 1. 這張圖回答什麼問題

Timeline 用**階段（phase）與里程碑**講一個架構/雲端遷移故事，適合向管理層、PMO、stakeholder 溝通 roadmap。

它唔係 project schedule（唔畫 exact date/dependency）；詳細排期用 Gantt。

## 2. 圖解導讀

- **Phase 0 — Discover**：盤點應用與資料、評估依賴與風險、定義 landing zone 與 guardrails。
- **Phase 1 — Foundation**：部署身份與 network hub、建立 logging/security baseline、pilot CI/CD 與 IaC。
- **Phase 2 — Migrate**：Wave 1 低風險 workload、Wave 2 業務關鍵系統、parallel run 與 cutover rehearsal。
- **Phase 3 — Optimize**：FinOps/rightsizing、可靠性與 DR game day、退役 legacy estate。

## 3. 設計決策與取捨

- **相位先後有依賴關係**：identity/network/security baseline 必須先於 workload migration；唔好跳過 foundation 直接搬 app。
- **用 wave 分批**：按風險、依賴、business value 分 wave，降低一次過 cutover 風險。
- **每個 phase 要有 exit criteria**：例如 Phase 1 exit = SSO、central logging、network hub 通過 acceptance 測試。
- **時間尺度留白**：timeline 唔寫死日期，方便管理層按實際情況調整；日期與 resource plan 用 Gantt 或 PMO tool。
- **預留 rollback/parallel run**：migration 圖應提到舊系統仍在運行直到驗收。

## 4. 套用到你的環境

1. 把每個 phase 換成你組織的 program 名稱，並在說明補上 exit criteria/KPI。
2. 明確標出 migration factory（wave 執行團隊）與 security/compliance reviewer。
3. 為每個 wave 準備 cutover 與 rollback runbook，並在架構圖/foundation 圖連結。
4. 配合 `gantt-delivery-plan` 做詳細排期，形成 exec view + delivery view。
