## 1. 對應框架範圍

**COST06 Select the correct resource type, size, and number**（官方問題：`COST06: How do you meet cost targets when you select resource type, size, and number?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost06.html

此問題要求以 right-sizing 選出正確的資源類型、大小及數量，依據 workload 特性、效能要求及使用模式，而唔係靠保守的高峰估算；並把它視為持續紀律而非一次性設計。涵蓋 COST06-BP01 至 COST06-BP04。

## 2. 圖解導讀

### ① Model & Measure
- **Cost model by component**：在決定配置前，按元件拆分成本模型，並考慮總擁有成本（TCO）而唔止基礎設施費用。
- **Measured workload data**：以實際量度數據了解 compute、memory、storage、network 的需求，而唔係憑感覺。
- **Find the constraining dimension**：找出真正限制效能的維度（例如記憶體或網絡），令容量配合限制而非一律高估。

### ② Right-Sizing Decisions
- **Select resource type**：按工作負載特性選擇合適的 instance family 或 storage class（例如運算密集型 vs 記憶體密集型）。
- **Size to technical requirements**：以技術要求及量度數據決定大小，避免長期 over-provisioning。
- **Choose number of resources**：決定水平擴展的資源數量，配合架構的並行模式。

### ③ Automate & Share
- **Auto scaling from metrics**：以 target tracking 等 metric-based autoscaling 自動調整數量。
- **AWS Compute Optimizer**：根據實際使用數據取得 rightsizing 建議，並配合自動化或人手檢視落實。
- **Shared resources**：在合適情況下考慮共享資源或 pooled capacity，提高使用率並分攤成本。

### ④ Revisit Over Time
- **Demand cycles · data aging**：需求週期、資料老化及使用量增長會令原本合適的配置逐漸偏離，要定期重檢。
- **Effort matches cost impact**：right-sizing 投入要與成本影響相稱，高成本資源做深入分析，低成本資源用較簡單方式。

## 3. 架構設計要點

- **架構要支援橫向擴展**：改用無狀態、可水平擴展的設計，令 autoscaling 及資源數量調整更有效。
- **以監控數據驅動 rightsizing**：結合 CloudWatch、Compute Optimizer 及成本資料，避免憑經驗或高峰值選型。
- **保留安全緩衝但唔好過度**：為尖峰及故障預留 buffer，同時以 autoscaling 處理變動，減少長期閒置容量。
- **共享與隔離的取捨**：共享資源提升使用率但可能帶來 noisy neighbor 及合規風險，需按 workload 重要性決定。
- **建立定期重檢機制**：把 rightsizing review 納入成本檢視節奏，優先處理佔支出最高的資源。

## 4. 落地檢查表

1. 重大 workload 有按元件拆分的成本模型及實測使用數據。
2. 資源類型、大小及數量有依據，並記錄限制維度及選擇理由。
3. 適合的服務已啟用 metric-based autoscaling 及 rightsizing 建議。
4. 已定期（至少每季）重檢高成本資源的配置，並跟進調整。
5. 用 Well-Architected Tool COST06 逐條 BP 檢查並記錄風險。
