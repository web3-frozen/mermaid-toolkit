## 1. 對應框架範圍

**COST08 Manage demand and supply resources**（官方問題：`COST08: How do you plan for and supply resources to match demand?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost08.html

此問題要求令資源供應配合真實需求：先分析完整業務週期的需求型態，在可行時以 buffer 或 throttle 平滑需求，並以動態供應應付餘下波動，減少長期按 peak 配置容量的浪費。涵蓋 COST08-BP01 至 COST08-BP03。

## 2. 圖解導讀

### ① Analyze Demand
- **Demand across business cycle**：分析包括季節性及週期性高峰的完整業務週期需求，唔好只看平均值或單一高峰。
- **Focus on high-value workloads**：分析精力集中在佔成本高、需求變動大的 workload。
- **Measured demand vs required response times**：以實測需求及所需回應時間作供應決策基礎，在唔犧牲效能下避免長期 over-provisioning。

### ② Smooth Demand
- **Buffer with queues**：以 SQS、EventBridge、Kinesis 等緩衝短暫流量尖峰，讓後端按平均速度處理。
- **Throttle at the edge**：在 API Gateway / WAF 等入口做 throttling 或速率限制，保護後端並平滑流量。
- **Size capacity to average**：經過緩衝或限流後，容量可以按較接近平均需求配置，而唔係為瞬間峰值買單。

### ③ Dynamic Supply
- **Auto scaling**：以 EC2 Auto Scaling、ECS、EKS、Lambda 等按 metric 自動調整供應。
- **Scheduled scaling**：對可預測的時間型態（例如辦公時間、推廣檔期）預先排程擴縮。
- **Event-driven capacity**：以事件驅動模式按需建立容量，例如 serverless 或 job queue workers。

### ④ Verify Fit
- **Monitor utilization & latency**：持續監察使用率及延遲，確保省成本同時唔影響用戶體驗。
- **Adjust policies and limits**：按觀察結果調整縮放政策、buffer 深度及 throttle 限制，形成持續改善循環。

## 3. 架構設計要點

- **解耦架構是省成本的基礎**：以 queue、stream 及非同步處理分離前後端，才可以緩衝尖峰並按平均需求配置容量。
- **Buffer 深度要平衡成本與延遲**：queue 越深越能平滑尖峰，但會增加處理延遲及堆積風險，需按業務 SLA 設定。
- **區分可預測與不可預測波動**：可預測用 scheduled scaling，不可預測用 metric-based autoscaling，兩者配合減少過度配置。
- **Throttle 保護系統而非只用於省錢**：邊緣限流同時提升可靠性，但需回傳清晰錯誤及 retry 指引，避免用戶體驗受損。
- **持續驗證容量與服務水平**：以 utilization、latency、SLO 及成本一齊評估，避免過度縮減造成事故。

## 4. 落地檢查表

1. 高成本 workload 有完整業務週期的需求分析及容量規劃。
2. 適合的服務已加入 buffer 或 throttle 機制以平滑尖峰。
3. 運算及資料層已採用 autoscaling、scheduled scaling 或 event-driven 供應。
4. 有持續監控 utilization、latency 及成本，並定期調整縮放政策。
5. 用 Well-Architected Tool COST08 逐條 BP 檢查並記錄風險。
