## 1. 對應 Lens 範圍

**Serverless Applications Lens** 將六大 pillar 延伸到 serverless 場景（RESTful microservices、mobile/web backend、stream processing）。重點：function/container 較短生命週期、managed service 整合、event-driven 設計、least-privilege 與 observability。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/

## 2. 圖解導讀

- **① Edge & Front Door**：Route 53 + ACM 提供 DNS/TLS；CloudFront + WAF 做 edge 防護；API Gateway/AppSync 做 API 入口、認證、throttling；Cognito 管理外部使用者身分。
- **② Event-Driven Compute**：Lambda 處理短生命週期 function；Step Functions 編排多步流程、retry、補償；Fargate 處理長時或需要完整 runtime 的 container；EventBridge/SNS/SQS 做事件路由與 buffer。
- **③ Managed Data**：DynamoDB（on-demand + streams）、Aurora Serverless v2、S3 event notifications/lifecycle、ElastiCache Serverless；減少自管 DB/OS。
- **④ Delivery, Security & Observability**：SAM/CDK IaC + canary/linear deployment；IAM least privilege、Secrets Manager、VPC endpoints、KMS；CloudWatch/X-Ray/Lambda Powertools structured logs/traces；DLQ、idempotency、backoff、concurrency 控制。

## 3. 架構設計要點

- **設計 for failure**：每一個 async invocation 要處理 retries、DLQ、timeout、idempotency；避免無限 retry loop。
- **Least privilege per function**：每個 Lambda 獨立 IAM role，權限只到需要 resource；敏感資料用 Secrets Manager/KMS。
- **避免 lambda-to-lambda 同步呼叫鏈**：用 EventBridge/SQS/Step Functions 解耦，控制 timeout 與 backpressure。
- **Observability 要結構化**：用 Powertools / OpenTelemetry 發 structured JSON log、trace ID、business metric。
- **成本與效能**：right-size memory、利用 Graviton、provisioned concurrency 只用在 latency-critical endpoint；DynamoDB on-demand 與 provisioned 按 traffic pattern 選。

## 4. 落地檢查表

1. 每個 function 有 timeout、memory、concurrency、DLQ、retry policy，並有 idempotency 設計。
2. API 入口有 authn/authz、WAF、rate limit；service-to-service 用 IAM/私有 endpoint。
3. IaC 與 pipeline 支援 canary/linear deployment 及自動 rollback。
4. 有 structured logs、metrics、traces、alarms，並量測 cold start、error rate、p95 latency。
5. 用 Well-Architected Serverless Lens review questions 逐項檢查並記錄 high-risk items。
