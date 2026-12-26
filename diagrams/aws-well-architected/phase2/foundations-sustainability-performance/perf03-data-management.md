## 1. 對應框架範圍

**PERF03: How do you select and manage data stores to meet performance requirements?**（Data management）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/perf03.html

本題涵蓋按資料形狀同 access pattern 選擇 purpose-built data store、評估同調校 configuration、收集 store-level metrics 同建立 baseline、改善 query 效能，以及用 caching 減輕 primary store 負載（PERF03-BP01 至 BP05）。

## 2. 圖解導讀

### Data Shape and Store Selection
- **Access pattern analysis**：分析資料類型、隨機或順序存取、吞吐量、延遲要求、讀寫比例、一致性同持久性需求。
- **Purpose-built store**：按需求選 RDS/Aurora、DynamoDB、S3、OpenSearch、Redshift、ElastiCache 等，唔好所有 dataset 都塞入同一個 database engine。

### Configuration and Baseline
- **Store configuration**：針對 read/write/consistency 調校，例如 read replica、partition key 設計、connection pooling、provisioned capacity 模式。
- **Representative load test**：用貼近生產嘅負載驗證設定，唔好直接喺生產試錯。
- **Store-level metrics**：除 CPU/disk 外，亦要收集 lock contention、slow query、hot partition、throttling 等 store-level 指標。
- **Known performance baseline**：建立正常延遲同吞吐基準，方便判斷現時係正常定退化。

### Query and Data Layout Optimization
- **Indexes and query plans**：用 execution plan 檢查全表掃描、缺 index、partition pruning 不足等問題，並保持 statistics 新鮮。
- **Maintenance**：定期做 table hygiene、vacuum、reindex 等，避免資料量增長令查詢變慢。

### Read Acceleration and Caching
- **Cache close to readers**：用 ElastiCache、DAX、CloudFront 等將熱讀資料放近讀取端，減少 primary store 壓力。
- **Freshness and invalidation**：設計清楚 TTL／invalidation 策略，平衡資料新鮮度同 cache hit rate，唔好 cache 高變動資料而導致頻繁失效。

## 3. 架構設計要點

- **唔好一個 engine 打天下**：單一 database 會迫使唔同 access pattern 嘅 dataset 付出多餘延遲、吞吐同成本；按 dataset 選 store 並記錄理由。
- **預設設定通常唔夠**：read offloading、write scaling、tiering、connection handling 要按 access pattern 明確配置。
- **Store-level observability 必備**：只睇 host CPU 會遮蓋鎖競爭、慢查詢、熱 partition 等瓶頸；baseline 要涵蓋 store 層面。
- **Query 同 schema 設計隨資料增長調整**：index、partition key、query pattern 要隨 volume 同流量定期檢視。
- **Cache 唔係萬能**：只 cache 適合嘅資料（讀多寫少、可接受短暫 stale），並確保 invalidation 策略唔會反過來拖垮 primary store。

## 4. 落地檢查表

- [ ] 每個 dataset 有選定 store 同理由紀錄（access pattern、latency、durability）。
- [ ] Store configuration 經 representative load test 驗證，並有明確 tuning 依據。
- [ ] Store-level metrics（slow query、lock、throttle、hot partition）已收集並對照 baseline。
- [ ] Query execution plan 同 index 使用有定期檢視，並有 maintenance 安排。
- [ ] Caching 層有 TTL／invalidation 策略，並監控 hit rate 同資料新鮮度。
