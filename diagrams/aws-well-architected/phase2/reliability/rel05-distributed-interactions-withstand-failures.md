## 1. 對應框架範圍

**REL05：How do you design interactions in a distributed system to mitigate or withstand failures?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05.html

呢個能力講當分散式系統的 dependency 變得不健康時，點樣設計互動去減輕同承受故障：優雅降級、throttle 同 rate limit、控制 retry 同 timeout、fail fast 同管理 queue backlog、移除 local state，以及預備經過測試的 emergency lever。對應 REL05-BP01 至 REL05-BP07。

## 2. 圖解導讀

### ① 優雅降級與保護
- 將唔必要的 hard dependency 轉為 soft dependency；dependency 故障時用 cached 或 partial fallback response，維持可預期的降級功能，而唔係整條 request 失敗。
- **API Gateway** 或 service 層做 request throttling，保護後端容量；per-client rate limit 隔離單一 noisy consumer。
- 事故時 load shedding 捨棄非關鍵流量，確保核心功能仍然可用。

### ② 重試與逾時控制
- Retry 要用 exponential backoff 加 jitter，並設 attempt cap；多層同時 retry 會造成 self-sustaining retry storm。
- 跨 process boundary 的 call 一定要有 connection timeout 同 request timeout，唔好依賴 framework 預設值。
- 用 circuit breaker 快速 fail fast，避免長時間佔用 thread 同 connection；queue 要有上限同 DLQ，並以 message age alarm 監控 backlog。
- 對 retry rate 同 queue age 設 alarm，及早發現放大效應。

### ③ 狀態與緊急槓桿
- 盡量令 compute node stateless，將 session state 外置到 session store；任何 node 都可以服務任何 request，方便 horizontal scaling 同 node replacement。
- 預先設計並演練 emergency levers，例如 feature flags、靜態降級頁、唯讀模式，用嚟暫停非關鍵功能或吸收 demand spike。
- 所有 lever 要有清楚操作權限同預期效果，並在 incident 前測試過。

## 3. 架構設計要點

- **只在合適層 retry**：配合 backoff、jitter、attempt cap 同 idempotency；否則短暫 impairment 會被放大成持續故障。
- **Throttling 同 rate limiting 分工**：throttling 保護整體後端容量，rate limiting 保護其他 tenant 免受單一 client 影響；回傳 429 同 Retry-After 讓 client 合作。
- **Bounded queue 同 fail fast**：queue 無上限會令 latency 無限增長同耗盡資源處理已放棄的 request；寧願快速拒絕 stale work，配合 DLQ 保留診斷資料。
- **Stateless 換取彈性**：外置 session state 增加一次資料存取開銷，但換來任何 node 可服務、無 sticky session、易於替換。
- **Emergency lever 要實戰驗證**：設計了但從未演練的 lever，事故時 responder 唔敢用或用法錯誤。

## 4. 落地檢查表

- [ ] 關鍵 dependency 有 graceful degradation 同 fallback，而唔係一刀切失敗。
- [ ] Retry 有 backoff、jitter、上限，且只在單一合適層執行。
- [ ] 所有跨 process call 有明確 timeout，queue 有上限同 DLQ alarm。
- [ ] Compute nodes 盡量 stateless，session 外置。
- [ ] Emergency levers 已定義 owner、操作步驟並定期演練。
