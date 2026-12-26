## 1. 對應框架範圍

Performance Efficiency pillar 對應 **5 個問題（PERF01–PERF05）**：validate performance requirements、compute and hardware、data management、networking and content delivery、monitor/test/improve performance。  
官方入口：https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html

## 2. 圖解導讀

### ① Edge & Content Delivery
- Route 53 latency/geo routing、CloudFront cache/compression/HTTP3、Global Accelerator anycast，將內容和連線盡量靠近使用者。
- API Gateway/ALB 做 throttling、response cache，保護後端。

### ② Purpose-Built Compute
- 按 workload 特性選擇：Graviton EC2/EKS（price-performance）、Lambda/Fargate（event-driven、burst）、Batch/Step Functions（批次與編排）、Auto Scaling（target tracking）。
- 避免「一種 instance type 走天涯」；用 benchmark 決定。

### ③ Data & Storage Selection
- 讀多寫少用 cache（ElastiCache/DAX）；交易資料用 Aurora/RDS（read replicas）；高規模 key-value 用 DynamoDB；S3 Intelligent-Tiering、EBS gp3、FSx 按 access pattern 選擇。
- 每種 store 要談 data model、index、partition key、retention。

### ④ Decoupling & Async
- SQS/EventBridge/Kinesis 作 buffer，將 spike 吸收，避免 synchronous call chain。
- Stream processing（Kinesis/MSK）處理 real-time data；配合 backpressure 和 idempotency。

### ⑤ Measure, Test & Improve
- CloudWatch/X-Ray/RUM 量測 latency、throughput、error rate、依賴延遲。
- Load/soak/stress test 驗證 capacity 和瓶頸；A/B、canary 實驗驗證架構選擇。
- 將量測結果 feedback 到 compute/data sizing 和 service 選擇。

## 3. 設計決策與取捨

- **Caching 一致性**：cache 提升效能但帶來 stale data；要定 TTL、invalidation、stampede 保護。
- **Serverless 成本/延遲曲線**：idle 成本低但高吞吐時 unit cost 和 cold start 要評估。
- **Async decoupling**：提升韌性和吞吐，但增加 eventual consistency、重試和 observability 需求。
- **過度優化**：要用 SLO 和實際 trace 找 bottleneck，避免 micro-optimization。

## 4. 落地檢查表

1. 有定義 latency/throughput/concurrency 的 SLO 和 benchmark 場景。
2. 每個 component 有量測數據支持其 instance/store/network 選擇。
3. 有 load test / soak test 並在 pipeline 或 staging 定期執行。
4. 所有 synchronous call chain 有 timeout、retry、circuit breaker 或 async fallback。
5. 每季檢視新 instance family / service features 並評估遷移價值。
