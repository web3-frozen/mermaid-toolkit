## 1. 對應框架範圍

Reliability pillar 對應 **13 個問題（REL01–REL13）**：service quotas、network topology、service architecture、distributed interactions、observability、demand changes、change management、backup、fault isolation、component failures、reliability testing、DR。  
官方入口：https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html

## 2. 圖解導讀

### ① Resilient Entry
- Route 53 health check + failover 處理 region/service failure。
- CloudFront、WAF/Shield 提供 global edge 和 L7 防護。
- ALB / API Gateway 應部署 Multi-AZ，並移除單一 instance 依賴。

### ② Fault-Isolated Compute
- Application 部署在 AZ A / AZ B（或更多 AZ），用 Auto Scaling / EKS node groups 跨 AZ。
- SQS/EventBridge 做 async decoupling、retry、DLQ，避免 downstream failure 拖死 upstream。
- Step Functions / workflow 處理 retry、timeout、compensation（saga）。

### ③ Resilient Data Layer
- Aurora / RDS Multi-AZ、自動 backup、point-in-time recovery。
- ElastiCache Multi-AZ（如 workload 需要）。
- S3 versioning + cross-region replication；critical data 用 Object Lock。

### ④ Backup & DR
- **AWS Backup** 集中 policy、cross-region / cross-account copy、vault lock。
- DR 策略按 RTO/RPO 選：backup & restore → pilot light → warm standby → active-active。
- DR runbook 和 game day 要定期測試，唔好只寫文件。

### ⑤ Monitor & Test Reliability
- CloudWatch metrics/alarms、SLO、health checks。
- Synthetic canary 模擬真實 user journey。
- Fault injection / chaos engineering 驗證隔離和 failover 假設；觀察實際行為再修正。

## 3. 設計決策與取捨

- **靜態穩定性（static stability）**：failover 唔應該依賴故障 region 的 control plane；預先配置 capacity 和 DNS/health check。
- **Retry with backoff + jitter**：避免 retry storm；配合 idempotency 和 DLQ。
- **隔離艙（cell-based architecture）**：將 blast radius 限制在 shard/cell；代價是營運複雜度增加。
- **Reliability 要 budget 化**：用 error budget 平衡 release 速度和穩定性。

## 4. 落地檢查表

1. 每個 service 有明確 availability target、RTO/RPO 和 dependency map。
2. 所有 stateful component 有 Multi-AZ、backup、restore 演練記錄。
3. 所有 asynchronous integration 有 retry/backoff、idempotency、DLQ、alarm。
4. 有定期 failure injection / DR game day，並記錄改善項目。
5. Service quotas、resource limits 和 scaling policy 有監控與 alarm。
