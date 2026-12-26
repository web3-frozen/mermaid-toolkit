## 1. 對應 Lens 範圍

**IoT Lens** 聚焦 IoT workload：device/edge、secure connectivity、ingestion、time-series storage、fleet management、OTA、security、operations 和 resilience。IoT 的特點是大量不穩定網絡的 device、長生命週期和 edge 運算。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/iot-lens/

## 2. 圖解導讀

- **① Devices & Edge**：sensors/actuators（FreeRTOS）、Greengrass gateway（local compute/buffering）、IoT Device Management jobs/OTA；edge ML/local rules 處理斷網。
- **② Secure Connectivity & Ingestion**：IoT Core（MQTT/TLS、device registry）；X.509/mTLS/Private CA/IoT policy/custom authorizer；IoT Rules 將訊息路由到 EventBridge/Lambda/SQS/Kinesis/SNS；Device Defender 做 audit/anomaly detection。
- **③ Storage, Analytics & Applications**：Kinesis/MSK stream processing；Timestream/DynamoDB 儲存 time-series/device state；S3+Glue data lake 做歷史分析；QuickSight/EKS/Lambda 提供 fleet dashboard/API。
- **④ Fleet & Platform Operations**：CloudWatch/X-Ray 監控 connectivity/lag；fleet provisioning/device registry lifecycle；secrets rotation、IAM、audit logs、GuardDuty；Multi-AZ/multi-region reconnect/DR 策略。

## 3. 架構設計要點

- **Device identity 要強制**：每 device 用 X.509 cert/mTLS，cert 有 rotation/revocation；唔好共用 credential 或 hardcode secret。
- **Edge resilience**：gateway 要 buffer/forward、local decision、offline store；OTA update 要分批、可回滾、有 health check。
- **Ingestion scaling & backpressure**：device 連線/訊息量會 burst；用 IoT Core + SQS/Kinesis buffer，consumer 有 idempotency/batch 處理。
- **Data lifecycle**：高頻 telemetry 分層（Timestream/S3 lifecycle）；只保留需要解析度，避免成本爆炸。
- **Fleet observability**：監控 device connectivity、cert expiry、OTA success rate、message lag、異常 device 行為（Device Defender）。

## 4. 落地檢查表

1. Device 有唯一 identity（cert/key）、rotation/revocation、least-privilege IoT policy。
2. Edge/gateway 有 offline buffering、OTA rollout/rollback 和 health check。
3. Ingestion pipeline 有 backpressure、DLQ、idempotency、retry 和 monitoring。
4. Data storage/lifecycle 按 time-series access pattern 設計，有 retention/archive policy。
5. Fleet dashboard/alerts 覆蓋 connectivity、cert expiry、OTA、anomaly 和 DR reconnect。
