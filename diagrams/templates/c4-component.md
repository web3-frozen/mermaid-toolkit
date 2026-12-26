## 1. 這張圖回答什麼問題

C4 Component 是第三層，展開某一個 container 內部：**「API 內部有哪些模組、職責如何切分、彼此如何依賴？」**  
適合在 detailed design review 中討論模組邊界、transaction boundary 與可靠性設計。

## 2. 圖解導讀

- **HTTP Router**：處理 routing、middleware、輸入驗證，是唯一對外入口。
- **Authorization**：集中式 policy engine，做細粒度權限判斷，避免權限邏輯散落各 module。
- **Orders Module**：訂單生命週期與定價相關 business logic。
- **Accounts Module**：客戶 profile 與偏好設定。
- **Outbox Publisher**：與 Orders 共用資料庫 transaction，將事件可靠地發佈到 Kafka。
- **PostgreSQL / Kafka**：資料與訊息的持久邊界。

流量是：`Router → Authz → Module → DB / Outbox → Event Bus`。  
架構上採用 **Transactional Outbox**：先把 outbox row 寫入數據庫同一 transaction，再由 publisher 發出，避免「DB 寫入成功但 message 發送失敗」的不一致。

## 3. 設計決策與取捨

- **Authorization 獨立元件**：可獨立測試與演化 policy，但需注意延遲與可用性；可 cache policy decision 或 fallback。
- **Module 直接寫 DB**：在單一 service 內保持一致 transaction；若成長為獨立服務，再拆成 database-per-service。
- **Outbox 換取可靠性**：多了一個 publisher 與 outbox table，但換來 at-least-once delivery 與可審計性。
- **避免在 component 圖畫 class/table**：這裡只表達元件職責與依賴，ERD 留給資料層。

## 4. 套用到你的環境

1. 先畫出對外 entry point 與跨 module 共用的 capability（authz、audit、config）。
2. 每個 module 標明唯一 owner 與主要資料擁有權。
3. 標出哪些 interaction 是同步、哪些經 event/outbox 非同步。
4. 用 code review 檢查：router 有冇繞過 authz？邊個 module 對邊個 table 有寫入權？
