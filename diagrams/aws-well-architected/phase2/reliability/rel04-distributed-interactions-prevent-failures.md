## 1. 對應框架範圍

**REL04：How do you design interactions in a distributed system to prevent failures?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel04.html

呢個能力講分散式系統組件之間的互動設計，目的係預防故障：將每個 dependency 按 communication style 分類、用 published interface 同 durable intermediary 鬆耦合、令控制系統做 constant work，以及令 mutating operation 具 idempotency，避免 retry 同重複訊息破壞狀態。對應 REL04-BP01 至 REL04-BP04。

## 2. 圖解導讀

### ① 依賴分類與逾時
- 將每個 dependency 標示為 **synchronous** request-response、**asynchronous** event/queue 或 **batch** scheduled job，並按類型設定 error handling、timeout 同 retry。
- Synchronous call 要有 explicit timeout 同 fail fast，唔好無限等待；timeout 亦要短於 caller 的 deadline。
- 每個 interaction 都應該有清晰 boundary，令一個 component 出錯時故障留在該 boundary，唔會沿同步呼叫鏈擴散。

### ② 鬆耦合與固定工作量
- 組件經 **published interface** 或 durable intermediary 溝通，例如 **SQS**、**EventBridge** 或 workflow service，將 producer 同 consumer 在時間同可用性上解耦。
- 避免共享 database 或 direct point-to-point call，否則會重新引入 tight coupling，阻礙獨立 scaling 同 recovery。
- 控制系統要 **do constant work**：demand 或 failure 數量突然上升時，控制面工作量唔應該隨故障數目同步暴增。
- 用 traffic shaping、admission control 同 bounded concurrency 保護自己。

### ③ 冪等與批次安全
- Mutating operation 要支援 **idempotency key**，令 client 可以安全 retry；consumer 亦要偵測重複 delivery，避免重複扣款或重複建立記錄。
- 用 conditional write 或 optimistic locking 保護共享狀態。
- Batch job 要由 scheduler 確保同一時間只有一個 active run，避免並行執行損壞輸出。
- Retry 要配合 backoff 同 bounded attempts，失敗訊息進入 **DLQ** 以便調查。

## 3. 架構設計要點

- **假設 at-least-once**：AWS messaging 服務通常係 at-least-once delivery，唔可以假設 exactly-once；所有會改變狀態的操作都要 idempotent。
- **同步鏈路越短越好**：每多一層同步依賴，整體可用性就乘上該依賴的可用性；能 async 就經 durable queue 緩衝，但要處理 ordering、DLQ 同 consumer lag。
- **Constant work 控制面**：控制系統設計成固定工作量或預先計算，唔好令 retry、failure event 或 demand spike 直接放大控制面負載。
- **Batch single-flight**：用 scheduler 或 lock 保證單一執行實例；代價係併發度下降，但避免資料競爭同重複輸出。
- **Timeout 同 retry 分層**：只在合適層 retry，配合 idempotency，否則 retry storm 會放大故障。

## 4. 落地檢查表

- [ ] 所有 dependency 已分類為 sync、async 或 batch，並有對應 timeout 同 retry 策略。
- [ ] 關鍵互動經 published interface 或 durable intermediary，冇共享 database coupling。
- [ ] 所有 mutating API 支援 idempotency key，consumer 有重複訊息處理。
- [ ] Batch job 有 scheduler 防止並行重複執行。
- [ ] 控制面在同時間大量故障或流量急升時仍維持 constant work。
