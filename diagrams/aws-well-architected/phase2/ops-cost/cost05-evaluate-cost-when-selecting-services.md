## 1. 對應框架範圍

**COST05 Evaluate cost when selecting services**（官方問題：`COST05: How do you evaluate cost when you select services?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost05.html

此問題要求選擇每個服務及元件時，以完整成本及合適度作決定：涵蓋 total cost of ownership、營運負擔、授權、data transfer 及維護成本，並以實際及預測使用量作基礎。涵蓋 COST05-BP01 至 COST05-BP06。

## 2. 圖解導讀

### ① Requirements & Scope
- **Workload requirements**：先釐清效能、合規、SLA、可用性等要求，成本評估才有比較基礎。
- **All components + dependencies**：分析不能只計主要運算服務，要包括所有相依元件（網絡、儲存、監控、第三方服務等）。

### ② Total Cost of Ownership
- **Infrastructure charges**：表列價格只是其中一部分，唔係決策唯一依據。
- **Operational overhead**：管理及維護所需人力與工具成本（例如自建 vs 託管服務）要計算在內。
- **Licensing · data transfer · support**：授權模式、傳輸費及支援計劃都會顯著影響 TCO。
- **Full TCO comparison**：以實際及預測使用量比較各方案，避免只憑單價判斷。

### ③ Deliberate Selection
- **Business-value-driven choice**：選擇要配合業務價值，唔好單純為省錢而選用增加風險或拖慢交付的方案。
- **Analysis effort proportional to savings**：分析深度要與潛在節省相稱，高成本元件做深入分析，低成本元件用較簡單估算。
- **Technical · financial · business stakeholders align**：技術、財務及業務持份者共同參與，分享 trade-off 並達成共識。

### ④ Continuous Reassessment
- **Reassess as workload changes / new services**：工作負載及可用服務會變，服務選擇要持續重新評估，而唔係一次決定用一世。

## 3. 架構設計要點

- **以 TCO 而非標價比較**：建立包含基建、營運、授權、傳輸及支援的比較表，特別是自建 vs managed service 的取捨。
- **分析投入要按比例**：先按成本影響排序元件，把時間集中在佔支出最大或變動最大的部分。
- **用實際數據改善估算**：將實際使用量、監控數據及過去專案經驗回饋到成本模型，減少估算偏差。
- **服務選擇要跨部門對齊**：让 finance 與 engineering 共同檢視 trade-off，避免工程選型與預算脫節。
- **唔好忽略長遠維護成本**：自建方案初期可能較便宜，但長期維護、升級及人力成本要一併考慮。

## 4. 落地檢查表

1. 服務選型前已列明 workload 要求、所有元件及依賴。
2. 每個主要方案有 TCO 比較，包含基建、營運、授權、傳輸及支援成本。
3. 分析深度與潛在節省相稱，並有技術、財務、業務共同參與。
4. 決策有理據及文件記錄，並定期在 workload 變化時重新檢視。
5. 用 Well-Architected Tool COST05 逐條 BP 檢查並記錄風險。
