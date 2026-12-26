## 1. 這張圖回答什麼問題

State machine（狀態機）描述**一個 entity 或 workflow 的生命週期**：有哪些狀態、什麼事件觸發轉換、哪些係成功/失敗/terminal state。

適合 domain modeling、workflow engine 設計、event-driven system 的 consistency 討論。

## 2. 圖解導讀

- **Draft → PendingPayment**：使用者提交訂單。
- **PendingPayment → Paid / Cancelled**：付款成功或被拒/逾時。
- **Paid → Fulfilling → Shipped → Delivered**：正常履行流程。
- **Shipped → Returned → Refunded**：交付失敗/退回與退款路徑。
- **Paid → Refunded**：履行前取消亦可退款。
- `[*]` 是起始與結束 pseudo-state；`Delivered`、`Cancelled`、`Refunded` 是 terminal states（可按 business 需要延伸）。

## 3. 設計決策與取捨

- **用狀態而不是 boolean flags**：`isPaid`、`isShipped` 組合會產生非法狀態；state machine 令合法轉換顯式化。
- **Transition label 寫事件/條件**：例如 `payment captured`、`timeout / declined`；guard condition 可在文件另列。
- **失敗路徑一定要畫**：只畫 happy path 會令 exception handling 冇規格；至少要覆蓋 timeout、declined、cancel。
- **Terminal state 與補償流程**：退款/退貨屬於補償；如果採用 event sourcing/saga，可對應補償事件。
- **狀態命名與 API/DB enum 一致**：避免 `PAID` vs `paid` 不一致造成 integration bug。

## 4. 套用到你的環境

1. 先列出所有狀態與合法 transition table，再畫圖。
2. 為每個 transition 指定 owner、事件來源與 idempotency 規則。
3. 定義每個狀態的 timeout / SLA（例如 PendingPayment 15 分鐘後自動 cancel）。
4. 用 property-based test 或 state machine library 驗證非法轉換會被拒絕。
