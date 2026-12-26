## 1. 對應 Lens 範圍

**Connected Mobility Lens** 聚焦交通運輸/車聯網：connected vehicle、edge、secure telemetry、mobility/fleet services、location/geofencing、OTA、安全與合規、分析和可靠性。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/connected-mobility-lens/

## 2. 圖解導讀

- **① Vehicle & Roadside Edge**：connected vehicle/TCU/sensors；Greengrass edge gateway（local processing/buffer）；charging/fleet depots、roadside/V2X units。
- **② Secure Telemetry & Connectivity**：IoT Core MQTT + mTLS；Kinesis/MSK telemetry/event stream；API Gateway/AppSync 給 driver/fleet apps；Private CA/cert lifecycle/WAF。
- **③ Mobility Services & Fleet Ops**：fleet management/dispatch（EKS/ECS/Lambda）；booking/payments（Step Functions/EventBridge）；OTA update/device jobs（phased rollout/rollback）；Location Service/geofencing/routing。
- **④ Data, Analytics & Safety**：S3+Glue trip/telemetry lake；Timestream/DynamoDB vehicle state；SageMaker predictive maintenance/driver insights；safety/compliance reporting/incident investigation；Security monitoring（GuardDuty/SIEM）。

## 3. 架構設計要點

- **Vehicle identity & cert lifecycle**：每車/device 有唯一 identity、mTLS、cert rotation/revocation；OTA 簽名驗證防 supply chain 攻擊。
- **Edge offline & safety**：車輛斷網時要 local buffer/decision；safety-critical function 唔可以完全依賴 cloud；OTA 分批、health check、rollback。
- **Real-time vs batch**：vehicle state/alert 用 streaming + Timestream；historical analytics 用 S3 lake；小心 duplicated/out-of-order messages（idempotency、event time）。
- **Regulatory & privacy**：location/driver data 要分類、consent、anonymization、retention 和 data residency；cross-region 設計符合法規。
- **High availability**：ingestion、fleet dispatch、OTA 要 multi-AZ/DR；device reconnect storm 要有 backoff/throttle。

## 4. 落地檢查表

1. Device/vehicle identity、mTLS、cert rotation/revocation 和 OTA signing 已落實。
2. Edge/gateway 有 offline buffer、local safety logic、OTA phased rollout/rollback。
3. Streaming ingestion 有 backpressure、DLQ、idempotency、event-time processing。
4. Data privacy/consent/retention/residency 和 cross-region replication 符合要求。
5. Fleet operations、safety reporting、security monitoring 有 dashboard/alarm/runbook 和 DR 演練。
