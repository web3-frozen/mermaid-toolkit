## 1. 這張圖回答什麼問題

C4 Dynamic 用一個具體情境（scenario）展示**執行時期元件之間的編號互動**：  
「用戶按下 checkout 之後，請求依序經過哪些元件、各自做什麼？」

它補足靜態 C4 圖：container 圖看結構，dynamic 圖看 flow。

## 2. 圖解導讀

1. **Customer → Web SPA**：在瀏覽器觸發 checkout。
2. **Web SPA → Portal API**：以 HTTPS 呼叫 `POST /checkout`。
3. **Portal API → Database**：以 SQL/TLS 寫入訂單與交易資料。
4. **Portal API → Event Bus**：發佈 `OrderPlaced` 事件，交給後續非同步流程（付款、通知、倉儲）。
5. **Portal API → Web SPA**：回傳訂單狀態。

編號代表時間順序；圖中亦保留每段 interaction 的協定，方便對照 API 合約與 security control。

## 3. 設計決策與取捨

- **只畫一條 happy path**：dynamic 圖保持精簡；失敗、retry、補償流程用 sequence diagram 或 state machine 展開。
- **只畫參與此 scenario 的元件**：未參與的服務（例如 accounts）不出現，減少視覺噪音。
- **寫出關鍵資料動作**：`Writes order`、`Publishes OrderPlaced` 令讀者理解副作用。
- **不要把 message broker 畫成同步回傳**：事件發布是非同步；如果流程需要 wait，應另外標示 callback/consumer。

## 4. 套用到你的環境

1. 選一個對業務最重要、或最容易出問題的 scenario（checkout、login、payment、onboarding）。
2. 將步驟控制在 5–8 步，必要時拆成多張 scenario 圖。
3. 對照 trace / APM 檢查實際呼叫路徑是否與圖一致。
4. 若每一步都有明確失敗模式，可延伸到 sequence diagram 畫 `alt/else` 與 timeout。
