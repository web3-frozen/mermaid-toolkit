## 1. 對應框架範圍

**SUS02: How do you provision resources to match workload demand and avoid waste?**（Optimize resource provisioning）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/sus02.html

本題涵蓋用 elasticity 同 event-driven invocation 應對變動負載、動態 provision 同關閉非生產環境、按業務需要設定 SLO 同 steady-state baseload，以及善用 managed／serverless 服務（SUS02-BP01 至 BP04）。

## 2. 圖解導讀

### Elasticity and Event-Driven Work
- **Auto Scaling**：容量跟隨實際需求 scale out／scale in，唔好長期按 peak 預留；scaling metric 要真正反映需求（避免用同 workload 無關嘅平均 CPU）。
- **Event-driven invocation**：用 SQS、EventBridge、Lambda 等由事件觸發工作，組件只在有工作時消耗資源。
- **Replace polling**：唔好用固定週期 poll queue／table／partner endpoint，否則大部分時間都係白耗資源。

### Non-Production Environment Hygiene
- **Dynamic dev, build, test**：dev、build agent、test stack 按需 provision，例如透過 pipeline 或 IaC 即時建立。
- **Automatic teardown**：非工作時間或使用完自動銷毀，避免 orphaned build agents 同閒置環境長期運行。

### Right-Sized Baseload and Commitments
- **SLOs reflect business need**：SLO 按真實業務要求訂立，唔好全部拉到理論最高，否則每層都要為極少數 peak 長期 provision。
- **Matched steady-state capacity**：預測性強嘅 steady workload 用貼近需求嘅 baseload 容量，例如 Reserved Instances／Savings Plans 配合適當 sizing。
- **Commitments and Capacity Reservations**：兩者獨立選擇，唔好因買咗 commitment 而被迫用唔合適嘅容量。

### Shift to Managed and Serverless
- **Managed and serverless services**：當托管服務能比單一 workload 更有效管理容量時，將 undifferentiated capacity management 交出去。

## 3. 架構設計要點

- **容量跟需求唔跟恐懼**：按 peak 長期 provision 係最大浪費來源；用 autoscaling + queue buffering 處理 burst。
- **Event-driven 取代 polling**：polling 令組件長期運行但大部分時間閒置；改為事件觸發可同時減成本同碳排。
- **同步呼叫鏈會綁住容量**：長 synchronous chain 令 compute 大部分時間等下游；考慮 async／queue 解耦減少等待中嘅 provisioned capacity。
- **非生產環境要自動化生命週期**：靠人記得關機一定會漏；用排程或 TTL 機制自動 teardown。
- **SLO 同 commitment 分開決策**：先按業務訂 SLO 同 sizing，再獨立決定是否買 commitment 或 Capacity Reservation。

## 4. 落地檢查表

- [ ] 變動負載 workload 已用 autoscaling 或 serverless，並驗證 scale-in 行為。
- [ ] 已識別並移除不必要嘅 polling，改用 event-driven 觸發。
- [ ] Dev／build／test 環境有自動 provision 同 teardown（off-hours 無閒置）。
- [ ] SLO 同容量目標按業務需求訂立，唔係照抄理論最大值。
- [ ] Steady-state baseload 有按實際用量 sizing，commitment 同 Capacity Reservation 分開評估。
