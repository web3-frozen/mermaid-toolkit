## 1. 對應框架範圍

**SUS01: How do you measure, monitor, and account for the sustainability impact of your workload?**（Measure and monitor sustainability）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/sus01.html

本題界定如何定義同追蹤 resource usage efficiency（RUE）、將 RUE 同碳排數據放埋一齊睇，以及按 sustainability 目標選擇 Region（SUS01-BP01 至 BP03）。

## 2. 圖解導讀

### Resource Usage Efficiency
- **Core resource consumption**：用 compute、storage、network 等核心消耗指標做分子（例如 provisioned GB、vCPU-hours）。
- **Stable business metric**：用穩定嘅業務／客戶指標做分母（例如 active customers、每千次 request），定義唔好隨便改，才可跨版本比較。
- **Resource usage efficiency**：RUE = 資源消耗 ÷ 業務價值，例如「每 active customer 嘅 S3 儲存量」。
- **Baseline and improvement targets**：建立 baseline 同改善目標，令可持續發展進度可量度、可比較。

### Emissions and Region Data
- **AWS Sustainability console**：檢視歷史碳排放，涵蓋 Greenhouse Gas Protocol Scope 1、2、3。
- **Carbon emissions data exports**：透過 CUR carbon emissions data exports 同 API 將數據接入自動化同 dashboard，唔好單次快照。
- **Region selection**：同時考慮 grid carbon intensity、成本、延遲、服務可用性同合規要求，並隨業務變化重新評估 placement。

### Unified Sustainability View
- **Combined RUE and emissions dashboard**：將 RUE 同碳排數據用同一業務指標 normalise，令團隊睇到某個操作決定對排放嘅影響。
- **Operational decisions**：用嚟比較效率改善同需求增長嘅效果，避免「效率升但總排放因需求更大而升」被誤讀。

## 3. 架構設計要點

- **RUE 定義要穩定同有意義**：分子用核心消耗、分母用業務單位；定義一旦改動要記錄，否則趨勢失真。
- **效率同碳排一齊睇**：單睇 RUE 或單睇總排放都會誤導；兩者 normalized 到同一 business metric 才可支撐決策。
- **Dashboard 接真實帳單／使用數據**：用 CUR、碳排 exports、API 自動更新，避免人手整理造成延遲同錯誤。
- **Region 選擇係多目標取捨**：碳強度只係其中一個因素，要同 latency、cost、service availability、data residency 一齊權衡。
- **定期重檢**：當 Region 電網碳強度、新服務推出或業務需求改變時，重新評估 placement 同目標。

## 4. 落地檢查表

- [ ] 每個 workload 有明確定義嘅 RUE 指標（consumption ÷ business metric）。
- [ ] 已建立 RUE baseline 同改善目標，並定期比較。
- [ ] AWS Sustainability console 同 carbon emissions exports 已接入 dashboard／報表。
- [ ] Region 選擇有文件化理由，涵蓋碳強度、延遲、成本、合規。
- [ ] Dashboard 定期檢視，並將結果連到實際架構／營運改善行動。
