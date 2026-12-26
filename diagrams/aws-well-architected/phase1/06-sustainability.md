## 1. 對應框架範圍

Sustainability pillar 對應 **4 個問題（SUS01–SUS04）**：measure and monitor sustainability、optimize resource provisioning、enhance workload efficiency、optimize data and processing。  
官方入口：https://docs.aws.amazon.com/wellarchitected/latest/framework/sustainability.html

## 2. 圖解導讀

### ① Region & Zone Selection
- 選擇 low-carbon / renewable energy mix 的 region，同時考慮 latency、data residency 與服務可用性。
- 鞏固 resource footprint，避免散落多個 region/account 造成 stranded capacity。

### ② Demand Shaping
- Async/queue-based smoothing peaks；caching/CDN 減少重複運算。
- 將可延遲的 batch work time-shift 到較低碳強度或非峰值時段；用 user behavior default 引導低碳選項。

### ③ Efficient Architecture
- Graviton / right-sized instances；managed/serverless 提升整體利用率。
- Multi-tenancy 避免每個 tenant idle copies；HA footprint 與 business requirement 匹配，唔好過度 provision。

### ④ Data & Processing Efficiency
- S3 lifecycle/tiering、刪除 obsolete data、壓縮/去重、選擇合適格式（columnar/compression）。
- 過濾/聚合再處理，避免 full dataset 重算；log/metrics retention 按合規與價值設定。

### ⑤ Measure & Continuous Improvement
- 用 AWS Carbon Footprint Tool / usage metrics 量度；建立 per-request / per-tenant 的 sustainability KPI。
- 與 FinOps review 合併，因為減廢、rightsizing、減少 data transfer 通常同時減碳和減成本。

## 3. 設計決策與取捨

- **Sustainability vs latency/availability**：低碳 region 可能較遠；要按 workload 需求做 trade-off。
- **Managed services**：通常比自管有更高 utilization，但需留意 shared responsibility 和資料傳輸。
- **Retention**：保留過多 log/data 增加儲存能耗；但合規/audit 要求必須優先。
- **不要 micro-optimize**：先處理最大碳排來源（compute idle、storage bloat、重複 processing）。

## 4. 落地檢查表

1. 每個 workload 有 sustainability owner 和 baseline KPI（usage/carbon per request）。
2. Region selection 有記錄 energy/carbon、latency、data residency 考量。
3. 有 scheduling / queue / cache / retention policy 減少閒置和重複運算。
4. 定期與 FinOps 一齊 review rightsizing、storage lifecycle、unused resources。
5. 新架構決策（ADR）加入 sustainability 影響評估。
