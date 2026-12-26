## 1. 對應框架範圍

**OPS02 Derive essential insights**（官方問題：`OPS02: How do you derive essential insights from your telemetry?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops02.html

此問題聚焦如何由 focused telemetry 提煉出可執行 insight：先定義 KPI，建立 baseline，再透過 dashboard、告警及定期分析及早發現問題。涵蓋 OPS02-BP01 至 OPS02-BP03。

## 2. 圖解導讀

### ① Focused Telemetry Selection
- **Key metrics / Relevant logs / Traces**：Observability 是選擇性設計，只保留能解釋 workload 行為及業務影響的訊號。
- **Drop low-value data**：透過 filtering、sampling、log level 控制，刪走對決策冇幫助的資料，同時控制 observability 成本。

### ② Baseline & Correlation
- **Baseline each key signal**：為每個關鍵訊號建立正常 baseline，這樣「偏離 baseline」才有意義。
- **Correlate metrics logs traces**：將三類訊號關聯分析，特別是在多個訊號同時變動時，可以定位問題正在形成的區域。
- **Detect deviation**：以 anomaly detection 及 trend 分析找出未達 threshold 但正在惡化的變化。

### ③ Actionable Insights
- **Defined KPIs**：KPI 由業務成果推導，是判斷「有冇問題」的最高標準。
- **CloudWatch Application Signals**：提供每個服務的 RED 指標及 SLO 追蹤，配合 Application Observability / APM 作 trace backend。
- **Dashboards tied to KPIs**：dashboard 要圍繞 KPI 及 SLO 設計，唔係搬一堆原始 metric 上牆。
- **Threshold / SLO burn alerts**：以 baseline 設定 alert threshold，出 alert 時直接指向受影響的 KPI。

### ④ Data-Driven Decisions
- **Regular metric review**：定期檢視 workload metric 及 dashboard，唔好等出事才睇。
- **Early intervention / Refine**：在影響業務前介入，並把學到的東西回饋去調整 KPI 及 threshold。

## 3. 架構設計要點

- **Collect less, understand more**：先定義 KPI 再決定 telemetry，而不是先收集所有資料再想用途；這同時是成本與認知負荷的取捨。
- **Baseline 要有版本與季節性**：將 baseline 與業務週期（例如促銷、月底結算）對齊，避免正常波幅被當成 anomaly。
- **Dashboard 分層**：高層業務 KPI dashboard 給管理層，服務 RED / SLO dashboard 給 on-call，兩者用同一套 metric 定義以免數字打架。
- **警報以影響為本**：SLO burn-rate 與 symptom-based alert 優先於原因型 alert，減少 alert fatigue。
- **分析節奏要制度化**：把 metric review 放入每週 / 每月 ops cadence，並記錄調校 threshold 的決定。

## 4. 落地檢查表

1. 每個關鍵服務有明確 KPI、SLO 及對應 dashboard。
2. 已建立關鍵訊號的 baseline，並設定基於偏離的 alarm threshold。
3. Telemetry pipeline 有 filtering / sampling 策略，並定期檢視成本。
4. 每週 / 每月有 metric review 會議記錄，並有跟進項目。
5. 用 Well-Architected Tool OPS02 逐條 BP 檢查並記錄風險。
