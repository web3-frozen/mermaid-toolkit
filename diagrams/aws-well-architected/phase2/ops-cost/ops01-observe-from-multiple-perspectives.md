## 1. 對應框架範圍

**OPS01 Observe from multiple perspectives**（官方問題：`OPS01: How do you observe your workload from multiple perspectives?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops01.html

此問題要求由業務成果出發定義 KPI 與 SLO，再建立 application、user experience、dependency 三個視角的 observability。涵蓋最佳實務 OPS01-BP01 至 OPS01-BP03，包括 application telemetry、user experience telemetry 及 dependency telemetry。

## 2. 圖解導讀

### ① 業務成果與目標
- **Business KPIs**：先定義業務成果指標（例如 orders per minute），再決定要收集甚麼 telemetry，避免為收集而收集。
- **SLO + Error Budget**：把 KPI 化成 SLO 及 error budget，並以 RED method（Rate、Errors、Duration）作為起始技術指標，令量度結果可以 alarm、可以問責。

### ② Application Perspective
- **App telemetry**：以 OpenTelemetry SDK / ADOT 為應用程式加入 metrics、logs、traces 的標準化 instrumentation。
- **Structured logs、Distributed traces、Custom metrics**：結構化 log 帶 trace ID 方便關聯；CloudWatch APM / X-Ray 追蹤單一 request；CloudWatch embedded metric format 發佈自訂業務及技術 metric。

### ③ User Experience & Dependency Perspectives
- **CloudWatch RUM / Synthetics**：RUM 量度真實用戶 session 的體驗；Synthetics canary 主動模擬關鍵用戶旅程，補足被動 telemetry 的盲點。
- **Database & cache、Third-party APIs**：量度下游 latency、timeout、錯誤率、connection pool 使用率，以及第三方依賴的 SLA。
- **CloudWatch Application Signals**：提供 service map 與每個服務的 RED 指標，將 application 及 dependency 視角串連。

### ④ Insights & Feedback Loop
- **Dashboards + SLO burn alarms**：dashboard 同 alarm 直接對應 SLO，而唔係單純 CPU 使用率。
- **Runbooks / auto remediation**：alert 要連到 action；最後以「Refine KPIs and telemetry」回到起點，隨 workload 演化持續調整。

## 3. 架構設計要點

- **Business-first instrumentation**：任何 telemetry 都要追溯到一個 KPI 或 SLO；冇對應決策用途的 metric 應該刪減，以控制 observability 成本。
- **Three perspectives, one correlation key**：application、user、dependency 三層資料要用共同的 trace / request ID 關聯，否則出事時仍然要靠猜。
- **Synthetic + RUM 互補**：RUM 反映真實用戶但覆蓋唔均勻；canary 提供穩定、可持續的 baseline，兩者一齊用才看到全貌。
- **Dependency 延遲要當成 SLO 一部分**：好多事故源自第三方 API 或 DB 樽頸，唔量度下游就無法及早發現。
- **Alert 必須 actionable**：SLO burn-rate alert 比靜態 threshold 更少假警報，亦直接反映用戶影響。

## 4. 落地檢查表

1. 每個 production workload 有文件化的 KPI，並連到 SLO 及 error budget。
2. Application、RUM、Synthetic canary、dependency 四類 telemetry 全部有覆蓋，並以 trace ID 關聯。
3. Dashboard 同 alarm 以 SLO 及 RED 指標為主，每個 alarm 有 owner 及 runbook。
4. 定期檢視 telemetry 成本與使用率，刪除冇對應 KPI 的資料來源。
5. 用 Well-Architected Tool OPS01 逐條 BP 檢查並記錄風險。
