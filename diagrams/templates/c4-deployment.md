## 1. 這張圖回答什麼問題

C4 Deployment 將邏輯上的 container 映射到**實際基礎設施**：  
「服務跑在哪個 region、AZ、namespace/cluster？資料庫如何做到 Multi-AZ？replica 數量與失敗域是什麼？」

它適合用於 HA/DR 評審、network 分區討論、以及容量規劃前的部署基線。

## 2. 圖解導讀

- **Cloud Region**：主要部署區域，承載整個 production footprint。
- **Availability Zone A / B**：應用層跨 AZ 部署；兩個 K8s cluster 或同一 cluster 跨 AZ 節點均可按實際情況調整。
- **Portal API（Go，3 replicas）**：每邊各有 replica，單一 AZ 故障仍可服務。
- **Web SPA（Static）**：可放 CDN origin / object storage；圖中保留在 cluster 內作示意。
- **PostgreSQL HA（Managed service，Multi-AZ）**：資料層由 managed service 提供跨 AZ failover。
- **Rel(api → db, SQL/TLS)**：應用層以 TLS 連線到資料庫。

## 3. 設計決策與取捨

- **用 AZ 而唔係實體 server**：表達 failure domain，而唔係綁死某部 VM；上雲/搬遷時圖仍然成立。
- **每層都寫 replica / HA 方式**：令 HA 不是口號，而是可檢查的設定。
- **Managed service 與自建要區分**：database 的 backup、patching、failover 責任在 managed service 還是團隊，圖或說明要講清楚。
- **不要把 network security group 全畫進來**：network zone/防火牆細節留給 deployment-network-zones 圖，避免擁擠。

## 4. 套用到你的環境

1. 把 C4 Container 圖中的每個 container 對應到 deployment node。
2. 標示 replica 數、AZ 分佈、以及 stateful workload 的 HA/backup 策略。
3. 檢查單點故障（SPOF）：負載平衡器、DNS、message broker、identity provider 是否跨 AZ？
4. 加上 RTO / RPO 指標和 DR runbook 連結，讓圖成為可靠性評審入口。
