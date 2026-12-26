## 1. 對應框架範圍

**OPS04 Mitigate deployment risks**（官方問題：`OPS04: How do you mitigate deployment risks?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04.html

此問題要求設計 workload 時就一併考慮部署、更新及復原方式：以漸進式部署、自動化測試、健康檢查及 deterministic rollback 減低變更失敗的影響。涵蓋 OPS04-BP01 至 OPS04-BP03。

## 2. 圖解導讀

### ① Pre-Deployment Safety
- **Automated tests in pipeline**：unit、integration、smoke test 在部署前自動執行，作為第一道防線。
- **External dependency rollout tests**：對第三方及下游依賴做 contract test 及版本化 API 測試，確保對方改動唔會令自己出事。
- **Immutable versioned artifact**：部署的 artifact 不可變、有版本，回滾時可以確定回到哪一個版本。

### ② Safe Deployment Strategies
- **Canary release**：先將小部分流量導向新版本，觀察 bake time 內的健康指標，正常才逐步放大。
- **Blue/green**：兩套環境並存，切換流量即可上線或即時退回舊版，適合需要快速回滾的場景。
- **Feature flags**：把「部署」與「發布」分開，功能可以部署但未開啟，出事時關 flag 即可，唔需要重新部署。

### ③ Health Gates & Rollback
- **Health & business metrics**：部署期間同時監察技術指標（error rate、latency）及業務指標（轉換率、訂單量）。
- **Automated quality gate**：以 CloudWatch alarm 等訊號自動判斷每一階段是否健康，唔靠人手目測。
- **Deterministic rollback**：由監控訊號自動觸發回滾到 known-good version，並保留舊版本以便即時切換。

### ④ Feedback & Recovery
- **Post-deploy verification / Halt rollout on failure**：失敗時即時停止 rollout，避免影響擴大。
- **Update strategy from findings**：每次事故或回滾都回饋改善測試與部署策略，形成閉環。

## 3. 架構設計要點

- **選擇與 fault isolation boundary 對齊的部署單位**：按 AZ、cell、service 等隔離邊界分批 rollout，令爆炸半徑可控。
- **Canary vs blue/green 取捨**：canary 適合需要真實流量驗證的服務，blue/green 適合資料庫相容或需要即時切換的場景；亦可以兩者混合。
- **Rollback 必須自動且可預期**：人手 rollback 在壓力下容易出錯，要由 alarm 或 pipeline 自動觸發，並預先驗證回滾路徑。
- **DB schema 變更要和 rollback 相容**：採用 expand/contract 模式，避免新版本要回滾時舊 code 讀唔到新 schema。
- **外部依賴要先測試再全面採用**：第三方 API 的新版本先在 staging 或小流量驗證，唔好直接全量切換。

## 4. 落地檢查表

1. 所有 production 服務使用 canary、blue/green 或 feature flag 等漸進式部署策略。
2. 部署流程有自動化 health gate，失敗時會自動 rollback，並保留上一版 known-good artifact。
3. 外部依賴及版本升級有 contract test / rollout 測試。
4. 部署與 rollback 有定期演練，並量度 MTTR。
5. 用 Well-Architected Tool OPS04 逐條 BP 檢查並記錄風險。
