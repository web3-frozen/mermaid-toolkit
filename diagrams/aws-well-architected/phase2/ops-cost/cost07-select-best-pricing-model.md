## 1. 對應框架範圍

**COST07 Select the best pricing model**（官方問題：`COST07: How do you use pricing models to reduce cost?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost07.html

此問題要求按每個 workload 元件的使用模式選擇最合適的定價模型：穩定長期使用的部分用 commitment-based 折扣、短暫或彈性部分用按用量或可中斷模型，並考慮 Region 價格差異及第三方協議條款。涵蓋 COST07-BP01 至 COST07-BP03。

## 2. 圖解導讀

### ① Analyze Usage Pattern
- **Measure how each component runs**：先量度每個元件的使用型態（穩定、波動、可中斷），唔好把單一模型套用到整個 workload。
- **Forecast utilization baseline**：預測使用量基線，找出可安全承諾的長期用量水平。
- **Pricing model analysis**：按元件分析不同定價模型的成本，作為決策依據。

### ② Fit Pricing to Component
- **Commitment-based discounts**：Savings Plans / Reserved Instances 按實際使用量的 floor 大小購買，避免過度承諾造成浪費。
- **Spot / interruptible**：可中斷、容錯的工作負載（例如批次處理、CI runner）使用 Spot 的折扣備用容量。
- **On-Demand / serverless**：彈性大或短暫使用的元件保留按用量計費，避免被承諾綁死。

### ③ Region & Third Party
- **Choose Region by cost**：選擇 Region 時比較價格，但同時要考慮延遲、資料主權及合規要求。
- **Third-party agreements**：與第三方簽訂協議時，條款要令成本與實際帶來的價值掛鈎。
- **Monitor commitment coverage**：持續監察承諾覆蓋率及使用率，避免承諾不足或過剩。

### ④ Review Cadence
- **Regular cadence review / Adjust**：定期檢視承諾及定價選擇，並隨使用模式及業務需求變化調整。

## 3. 架構設計要點

- **分層匹配定價模型**：以 workload 元件為單位，穩定基線用 Savings Plans，彈性部分用 On-Demand / Lambda，容錯部分用 Spot。
- **承諾水平以 floor 為準**：以過去數月最低穩定使用量作承諾基礎，保留彈性，並以覆蓋率及使用率指標監控。
- **Spot 需配合容錯設計**：使用 Spot 前確保工作可中斷、可重試及有 checkpoint，並以多元化 instance types 減低中斷風險。
- **Region 選擇要平衡成本與合規**：價格差異可觀，但延遲、資料駐留及服務可用性是硬性約束。
- **建立定期檢視週期**：將 commitment 及定價模型檢視納入 CFM cadence，並在業務模式改變時提早重新評估。

## 4. 落地檢查表

1. 已按元件分析使用型態，並為穩定、彈性及可中斷部分選擇合適定價模型。
2. 承諾型折扣有按使用量 floor 設定，並定期監控覆蓋率及使用率。
3. Spot 工作負載具備容錯、重試及多元化容量設計。
4. Region 及第三方協議選擇有考慮成本、延遲及合規，並定期檢視。
5. 用 Well-Architected Tool COST07 逐條 BP 檢查並記錄風險。
