## 1. 對應框架範圍

**COST02 Monitor cost and usage**（官方問題：`COST02: How do you monitor your cost and usage?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost02.html

此問題要求建立成本可視性：透過一致的 tagging 標準將支出歸屬到團隊、產品及環境，處理共享及不可 tag 的成本，並以單位業務成果表達成本、主動監控變化。涵蓋 COST02-BP01 至 COST02-BP03。

## 2. 圖解導讀

### ① Tagging Standard
- **Consistent tagging standard**：全組織共用一套 tagging 標準（例如 team、product、environment、cost-center），令成本可以追溯到 owner。
- **Tag policies · IaC enforcement**：以 AWS Organizations tag policies 及 IaC 強制執行，新資源自動帶有正確 tag，唔靠人手補。
- **AWS Cost & Usage Report / Cost Explorer**：CUR 提供最細緻的成本及使用數據，Cost Explorer 作互動分析，是單一成本數據來源的基礎。

### ② Cost Allocation
- **Shared / non-taggable spend**：共享資源（例如網絡、平台服務）及不可 tag 的支出（例如部分支援費用）要明確識別。
- **Defined allocation rules**：以 ABC（Activity-Based Costing）或 usage metric 分攤規則，把共享成本分配給受益團隊，避免無人認領。
- **Cost per workload metric / business outcome**：把成本除以業務量（例如每千次 request、每張訂單），令效率在總支出上升時仍然可見。

### ③ Proactive Monitoring
- **AWS Cost Anomaly Detection**：自動偵測異常支出變化，唔需要等月結才發現。
- **Budget thresholds / Alerts routed to engineers**：預算門檻及 anomaly alert 直接送到負責的工程團隊，而唔係只通知財務。
- **Cost dashboards**：用 Anomaly Detection、Cost Explorer、QuickSight 等建立團隊及產品層面的成本 dashboard。

### ④ Engineering Action
- **Investigate cost changes**：收到 alert 後有流程調查原因（新資源、流量變化、配置錯誤等）。
- **Provisioning decision informed by cost**：把成本資訊帶入架構及採購決定，令工程決策同時考慮成本與效能。

## 3. 架構設計要點

- **Tagging 要在 IaC 層強制**：把 tag 放入 module / template 及 policy，配合 AWS Config 檢查未符合標準的資源。
- **共享成本一定要有分攤規則**：唔處理共享成本會令部分支出無法問責，亦削弱團隊對成本數據的信任。
- **單位成本比總支出更有用**：以 business outcome 為分母，避免業務增長時被誤判為成本失控。
- **Alert 要送到會採取行動的人**：anomaly 及 budget alert 應路由到工程 owner 並連到調查 runbook，而唔係堆在財務信箱。
- **Dashboard 分層**：管理層看趨勢與單位成本，工程團隊看服務及資源層級明細，兩者用同一套 CUR 數據。

## 4. 落地檢查表

1. 全組織有統一 tagging 標準，並以 policy 及 IaC 強制執行。
2. 共享及不可 tag 支出有文件化的分攤規則，並定期檢視。
3. 關鍵 workload 有單位業務成果成本指標及 dashboard。
4. Cost Anomaly Detection 及 Budgets 已啟用，alert 會路由到工程 owner。
5. 用 Well-Architected Tool COST02 逐條 BP 檢查並記錄風險。
