## 1. 這張圖回答什麼問題

C4 Container 是第二層，回答：**「系統由哪些可部署單元組成、它們如何協作、資料存放在哪裡？」**  
它不討論 class 或 function，只專注在應用程式、服務、資料庫、快取與 message broker 等 container 級別單元。

## 2. 圖解導讀

- **Web SPA（React）**：瀏覽器端 UI，只透過 HTTPS/JSON 呼叫 API，不直接接觸資料庫。
- **API Gateway + BFF（Go）**：統一入口與 backend-for-frontend，負責認證、聚合與 API 合約。
- **Async Worker（Python）**：背景工作與 event consumer，處理非同步流程。
- **Primary Database（PostgreSQL）**：交易資料的 system of record。
- **Cache（Redis）**：session 與讀取快取，降低資料庫壓力。
- **Event Bus（Kafka）**：domain event 的傳遞媒介，解耦 API 與 worker。

圖中刻意區分**同步請求路徑**（SPA → API → DB/Cache）與**非同步事件路徑**（API → Kafka → Worker → DB）。

## 3. 設計決策與取捨

- **API 與 Worker 分離**：避免長時間工作阻塞請求，也令 scaling 與失敗隔離更清晰。
- **Database 是唯一寫入來源**：Cache 只做加速，Event Bus 用於通知與流程編排，減少雙寫不一致。
- **Protocol 全部標明**：OIDC/JWKS、SQL/TLS、RESP/TLS、Kafka/TLS，方便之後制定 NetworkPolicy 與憑證管理。
- **Boundary 只用一個**：把整個系統畫在同一個 `System_Boundary`，避免在 container 圖早期就過度模組化。

## 4. 套用到你的環境

1. 將每個可獨立部署、獨立縮放或獨立版本化的單位畫成一個 Container。
2. 外部系統用 `System_Ext`，不要與自家 container 混在一起。
3. 問三個問題檢查完整性：認證從哪裡來？狀態寫入哪裡？非同步訊息由誰消費？
4. 下一層可用 `C4 Component` 展開單一 container；部署映射用 `C4 Deployment`。
