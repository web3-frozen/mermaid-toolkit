## 1. 對應框架範圍

**FND03: How do you establish consistent, centralized observability into your cloud resources across all accounts and Regions?**（Central observability management）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd03.html

本題界定組織層 observability 標準、跨帳戶／跨 Region 嘅集中式 telemetry 與事件監控（FND03-BP01 至 BP03），確保 foundation 同 workload 元件都可被關聯分析同快速回應。

## 2. 圖解導讀

### Organization Observability Standards
- **Observability policy**：明確訂立 telemetry 基線、命名、格式、保留期，以及單一 owner 對 telemetry 品質負責。
- **Common instrumentation**：foundation 元件（network、identity、shared security services）同 workload 用同一基線，例如 CloudWatch agent、OpenTelemetry SDK、X-Ray。
- **Log and metric schema**：統一 structured log 欄位同 correlation ID，令跨帳戶、跨 Region 嘅 logs、metrics、traces 可以對得上。

### Cross-Account and Cross-Region Aggregation
- **Observability Access Manager**：將 member accounts 嘅 metrics、logs、traces 分享到 central observability account，唔需要喺每個帳戶逐個設定。
- **Central CloudWatch**：提供共享 cross-account 檢視，foundation、workload、security 團隊喺 incident 時睇同一份資料。
- **X-Ray and traces**：追蹤跨服務請求路徑，將延遲同錯誤定位到具體元件。
- **Log archive account**：將 log 集中保存喺不可變、受控存取嘅 central S3 bucket，配合 retention 政策。

### Centralized Event Monitoring and Response
- **AWS Health organizational view**：由 Organizations 層聚合所有帳戶嘅 Health events，服務事故、resource retirement、憑證到期都唔會漏。
- **EventBridge central bus**：按 resource owner／工作負載將 events 路由到對應 team。
- **Automated response**：配合 SSM Automation / Lambda runbook 同 notification，縮短 detection-to-response 時間。

### Observability Health and Cost
- **Telemetry health and cost**：監控 ingestion 延遲、cross-account link 狀態、sampling 同 retention 成本，避免 central observability 自己壞咗都無人知。

## 3. 架構設計要點

- **Standards as code**：observability 設定（alarms、dashboards、agent config、log group retention）用 IaC 隨帳戶同 workload pipeline 一齊部署，減少 drift。
- **Central account 負責聚合，member account 負責產生**：member accounts 保留本地操作能力，central account 提供 cross-account read model；注意 cross-account link 嘅權限同成本。
- **Foundation 元件都要 instrument**：唔好只監控 application，network、identity、security 服務出問題時同樣需要 telemetry。
- **Retention 同 sampling 按 operational need 設計**：唔同 log 類型用唔同保留期同 tier，平衡調查需要同儲存成本。
- **Meta-monitoring**：為 telemetry pipeline 本身設 alarm（ingestion lag、delivery failure、dashboard/API 健康），並定期測試 cross-account 路徑。
- **Event routing 要對應 ownership**：Health event 同 alarm 要路由到實際 owner，並有 escalation 同自動處理流程。

## 4. 落地檢查表

- [ ] 已發佈組織 observability 標準（schema、保留期、owner），並透過 IaC 套用到新帳戶同 workload。
- [ ] 所有 member accounts 已接入 cross-account metrics/logs/traces 聚合，central team 可視察。
- [ ] AWS Health events 已用 Organizations view 聚合並經 EventBridge 路由到 owner。
- [ ] Foundation 元件（network、identity、security services）有 baseline telemetry。
- [ ] 已為 observability pipeline 本身設定健康 alarm、成本檢視同保留期政策。
