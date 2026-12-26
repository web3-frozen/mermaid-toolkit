## 1. 對應框架範圍

**PERF01: How do you validate and manage your workload's performance requirements?**（Validate workload performance requirements）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/perf01.html

本題界定如何將 performance requirement 連到 business objective、同其他 non-functional requirement 做取捨、訂立可量測 KPIs，以及定義 degradation alert 同 tolerance（PERF01-BP01 至 BP04）。

## 2. 圖解導讀

### Business-Aligned Requirements
- **Business objectives**：先講清楚用戶旅程同業務目標（例如結帳、搜尋、報表），再轉化為技術上可驗證嘅 performance requirement。
- **Measurable requirement**：每條要求要有 metric、target、condition（例如「喺 500 RPS 下，p95 搜尋延遲低於 300ms」），唔好只講「要快」。
- **Per-component targets**：唔同元件有唔同重要性，唔好將同一目標套落所有 component，否則資源錯配。

### Non-Functional Trade-off Analysis
- **Weigh cost, reliability, security, sustainability**：改善延遲可能增加成本或複雜度，要明確衡量並記錄。
- **Record reasoning**：將決定同假設寫入 ADR，並訂明何時（流量、業務優先級改變）要重新檢視。

### KPIs and Measurement
- **Business-oriented KPIs**：KPI 要反映業務成果（例如轉換率、每單延遲），並由 operational metrics 支撐。
- **Percentile metrics**：用 p50/p95/p99 同 throughput，唔好用平均值遮蓋 tail latency。
- **Named owner and cadence**：每組 requirement/KPI 有 owner，按節奏同 stakeholder 檢視。

### Degradation Alerts and Tolerances
- **Tolerance thresholds**：設定 early-warning tolerance（例如 p95 連續 5 分鐘高於 baseline 20%），在用戶受影響前通知。
- **Actionable degradation alerts**：alert 要對應 owner、runbook 同可行動條件，避免 alert fatigue。
- **Periodic revalidation**：流量同業務優先級改變後要更新 requirement、KPI 同 threshold。

## 3. 架構設計要點

- **Requirement 要有 metric / target / condition 三要素**：否則團隊無法測試、無法驗收，亦無法判斷架構改動有無幫助。
- **Performance 係 first-class requirement**：同 cost、reliability、security、sustainability 一齊喺設計階段權衡，並記錄 trade-off 理由。
- **Tail latency 優先**：平均值會隱藏慢用戶體驗；以 percentile-based SLO 作為設計同 alert 基礎。
- **Alert 設計要分層**：tolerance warning 同 SLO breach 分開，warning 用嚟提早介入，breach 才觸發 incident 流程。
- **Requirement 會過期**：指定 review cadence 同 owner，隨 traffic pattern 同業務方向更新。

## 4. 落地檢查表

- [ ] 每個 workload 有文件化嘅 performance requirements，含 metric、target、condition。
- [ ] 已記錄 performance 同 cost／reliability／security／sustainability 嘅 trade-off 同理由。
- [ ] KPIs 使用 percentile／throughput，而唔係單靠平均值。
- [ ] Degradation alert 有 tolerance threshold、owner 同 runbook，並定期測試。
- [ ] Requirements 同 KPIs 有指定 owner 同 review cadence。
