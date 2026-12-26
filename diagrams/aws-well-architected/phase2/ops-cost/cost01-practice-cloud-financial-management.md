## 1. 對應框架範圍

**COST01 Practice cloud financial management**（官方問題：`COST01: How do you implement cloud financial management?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost01.html

此問題要求建立雲端財務管理（Cloud Financial Management, CFM）制度：預算與預測、可量度目標、專案生命週期追蹤，以及持續跟進新服務與減價。CFM 是 finance、engineering 及 business 的共同責任。涵蓋 COST01-BP01 至 COST01-BP04。

## 2. 圖解導讀

### ① Governance & Shared Ownership
- **Finance · engineering · business**：成本管理唔係單一部門責任，三方要共用同一套語言及數據。
- **Shared vocabulary / single source of cost metrics**：統一指標定義及成本數據來源（例如 AWS Cost Explorer、CUR），避免各部門數字唔一致。
- **Regular review cadence**：以固定節奏檢視成本、預測及目標進度。

### ② Budgets & Forecasts
- **Forecast usage trends + business demand events**：預測要結合使用趨勢及業務事件（例如推廣、新產品上線），而唔係單純按上月數字外推。
- **Budgets with thresholds**：用 AWS Budgets 設定預算及門檻告警，在超支前通知 owner。
- **Budget owner per workload**：每個預算有明確負責人，令問責清晰。

### ③ Goals & Targets
- **Cost per unit of business outcome**：以單位業務成果成本（例如每張訂單成本）量度效率，而唔係只看絕對支出。
- **Measurable time-bound targets**：設定具體、有時限的成本優化目標。
- **Track efficiency vs absolute spend**：業務增長時總支出上升是正常的，重點是效率有冇改善。

### ④ Lifecycle & Currency
- **Track resources through project lifecycle**：由專案開始到結束追蹤資源，避免專案完結後資源仍然長開。
- **Review new services and price reductions**：持續留意新服務、功能及減價，評估是否值得遷移。
- **Reassess plan each cycle**：每週期重新檢視預算、預測及目標，形成閉環。

## 3. 架構設計要點

- **CFM 要三方共同治理**：建立 cross-functional FinOps 小組，定期開會檢視 forecast 與實際差異，並把決定記錄下來。
- **預測要包含業務驅動因素**：把推廣檔期、產品發布等 business event 納入 forecast，比純歷史趨勢準確。
- **以單位成本為核心 KPI**：令工程團隊在業務增長時仍然有清晰效率目標，避免「唔好洗錢」變成停止創新。
- **預算告警分層**：設定 50% / 80% / 100% 及 forecast 超支告警，並路由到 workload owner 而唔係只有財務部。
- **生命週期與新服務檢視制度化**：把資源下架及新服務評估納入固定 cadence，防止遺留成本累積。

## 4. 落地檢查表

1. 已定義跨 finance、engineering、business 的 CFM 治理機制及定期檢視節奏。
2. 每個 workload / 團隊有預算、forecast 及預算 owner，並設有門檻告警。
3. 成本優化目標以單位業務成果成本量度，並有明確期限。
4. 資源由專案開始到結束都有追蹤，完結後會清理。
5. 定期檢視新服務及價格變動，並記錄評估結果。
