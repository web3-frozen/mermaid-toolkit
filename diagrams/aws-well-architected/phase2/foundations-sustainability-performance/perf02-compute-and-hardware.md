## 1. 對應框架範圍

**PERF02: How do you select and use compute resources to meet performance requirements?**（Compute and hardware）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/perf02.html

本題涵蓋按 workload 特性選擇 compute model、收集 compute 相關 metrics、right-size、動態 scaling，以及有節制咁使用硬件加速器（PERF02-BP01 至 BP05）。

## 2. 圖解導讀

### Select Compute to Fit Workload Behavior
- **Workload profile**：分析 traffic 模式、執行時間、有無狀態、burst 程度（例如 request-response、long-running worker、event trigger）。
- **Compute model choice**：按特性揀 EC2、ECS/EKS、Lambda、Fargate 等，唔好因為習慣或 on-prem 經驗而照搬。
- **Mix models per component**：同一 workload 可以唔同 component 用唔同 model，例如 API 用 Lambda、推論用 GPU EC2、批次用 Spot。

### Metrics and Right-Sizing
- **Resource metrics**：收集 CPU、network、disk 等 CloudWatch metrics。
- **Application and in-guest signals**：加裝 CloudWatch agent 收取 memory、process、queue depth 等，填補預設 metric 盲點。
- **Right-sizing**：用 Compute Optimizer、utilization 數據同定期 review 調整 instance family／size，避免長期過度或不足配置。

### Dynamic Scaling
- **Scaling policy**：用 target tracking、predictive scaling 等跟隨實際負載，唔好 react 一個唔代表負載嘅 metric。
- **Test scale-out and scale-in**：兩邊都要測試，避免 scale-out 慢半拍或者 scale-in 震盪浪費資源。

### Specialized Accelerators
- **GPU, Trainium, Inferentia**：只有真正需要平行運算或 ML 推論／訓練嘅工作才用加速器，CPU 合適嘅工作留在一般 compute。
- **Scheduling and release**：妥善排程令加速器保持忙碌，空閒時釋放（例如 Spot、batch queue、auto scaling），避免長期閒置。

## 3. 架構設計要點

- **以量測取代習慣**：compute 選擇要基於 workload 特性同測試數據，並定期重新評估新世代 instance／服務。
- **唔好全公司標準化單一 instance family**：單一標準會迫使唔合適嘅 component 用錯配置，亦阻礙採用更好性價比嘅選項。
- **預設 metrics 唔夠**：一定要加 memory、queue depth、latency 等 application-level 訊號，否則 right-sizing 同 scaling 會失準。
- **Scaling 要配合 workload 模式**：無狀態 request 用 demand-based autoscaling；可中斷批次用 Spot；長連線／有狀態要考慮 warm pool 或 connection draining。
- **加速器要計利用率**：GPU 等成本高、耗能高，只在瓶頸係平行運算時使用，並用 scheduling 確保高利用率。

## 4. 落地檢查表

- [ ] 每個 component 嘅 compute model 有文件化理由，並定期檢視新選項。
- [ ] 已收集 in-guest 同 application metrics（memory、queue depth、latency）。
- [ ] Right-sizing 有定期執行（例如 Compute Optimizer 建議有 review 紀錄）。
- [ ] Auto Scaling 政策經測試，scale-out 同 scale-in 行為符合負載曲線。
- [ ] 加速器只用於合適工作負載，並有利用率監控同 idle 釋放機制。
