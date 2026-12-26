## 1. 這張圖回答什麼問題

Sequence diagram（時序圖）用時間軸展示**一個 authenticated API request 的完整交互**：認證、edge 防護、cache/idempotency、DB transaction、event publishing、retry 分支。

適合 API design review、SRE 故障分析、以及 onboarding 時解釋系統點運作。

## 2. 圖解導讀

- **User → Web SPA**：提交訂單。
- **SPA → IdP**：透過 OIDC PKCE 取得 access token，避免 client secret 放在瀏覽器。
- **SPA → API Gateway**：帶 Bearer token 呼叫 `POST /orders`。
- **Gateway**：驗證 JWT、rate limit、WAF，再 forward 去 Orders API。
- **Orders API → Redis**：讀 idempotency key，處理重複提交。
- **alt First request**：DB transaction 寫入 order、commit、publish `OrderCreated`、回 201。
- **else Retry**：命中 cached response，回 200，避免重複建立訂單。
- **Gateway → SPA → User**：回傳結果。

## 3. 設計決策與取捨

- **Idempotency 放 Redis**：保護重試安全；要設 TTL 和考慮 Redis 故障時 fail-open/fail-closed。
- **Transaction 後才 publish event**：圖中簡化為 sync publish；生產建議用 transactional outbox 或可靠 event bus。
- **只畫兩條分支**：happy path + retry；其他失敗（timeout、DB error、token expired）可另畫 error sequence 或在說明補充。
- **Actor 名稱與 C4 一致**：SPA、API Gateway、Orders API、Redis、PostgreSQL、Event Bus 在各圖使用同一命名，方便互相對照。

## 4. 套用到你的環境

1. 用實際 API endpoint 名稱或業務 scenario 命名（例如 `POST /orders`）。
2. 加上 timeout/retry/backoff 註解；如果需要，用 `Note over` 標示 SLA。
3. 檢查每個 hop 的信任邊界與認證方式：邊個 hop 做 authn？邊個做 authz？邊個做 rate limit？
4. 與 OpenAPI / trace 對照，確保順序與實際呼叫一致。
