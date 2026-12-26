## 1. 對應框架範圍

**REL03：How do you design your workload service architecture?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel03.html

呢個能力涵蓋 workload service architecture 的可靠性設計：刻意選擇 segmentation 程度、按 business domain 劃分 service boundary，並定義 machine-readable 的 API contract，令元件可以獨立 scale、recover 同 release，同時將故障限制在局部範圍。對應 REL03-BP01 至 REL03-BP03。

## 2. 圖解導讀

### ① 分段決策
- **Monolith** 是單一 deployable unit，運維簡單但所有功能綁在同一 release 同 failure domain。
- **Service-oriented architecture** 按 coarse business function 切分服務；**Microservices** 再切細，每個 service 擁有單一 capability。
- 決策要考慮 reliability requirement、team ownership 同 operational overhead；唔係一律微服務，而係揀達到目標下最簡單的 segmentation。

### ② 領域邊界
- 用 domain-driven design 的 **bounded context** 劃分服務，令邊界跟隨業務能力，而唔係 UI、database 等技術層。
- 每個 domain 由對應 team 擁有，可以獨立 deploy、scale 同 recover；元件盡量 stateless 同 loosely coupled。
- 避免 shared domain library 或共享 database，否則一個 domain 改動會迫使其他服務同步改同重新部署。
- 保留由 modular monolith 演進到更細服務的路徑，隨 adoption 增長才增加 segmentation。

### ③ 契約與演進
- 每個 API 有 published interface，內部實作可以獨立改動。
- 用 **OpenAPI** 或 **AsyncAPI** 提供 typed schema，並集中到 schema registry 作為單一 contract source。
- 定義 versioning strategy 同 backward compatibility 規則，配合 consumer-driven contract tests 在 CI 中驗證，避免生產環境才發現整合錯誤。

## 3. 架構設計要點

- **先 modular monolith，後 microservices**：微服務會帶來 network、retry、observability 同 coordination 成本；初創產品未需要時過早拆分會拖慢交付同增加故障模式。
- **按 business domain 切，唔按技術層切**：技術層切分會令一個業務改動橫跨多個 team 同 deploy；domain 切分提升 cohesion 同 fault containment。
- **獨立可部署性**：service 之間只經 published contract 溝通，避免共享 database 同共享 domain library 造成 tight coupling。
- **Contract 為先**：typed schema、versioning、contract test 令 producer 同 consumer 可以非同步演進；代價係要維護 schema registry 同兼容性紀律。
- **預留演進路徑**：segmentation level 會隨規模調整，邊界清楚比一開始切到最細更重要。

## 4. 落地檢查表

- [ ] 已記錄 segmentation 決策同理由，並對齊 reliability、team 同運維成本。
- [ ] Service boundary 按 business domain 劃分，有明確 owner。
- [ ] 服務之間冇共享 database 或 shared domain coupling library。
- [ ] 每個 API 有 OpenAPI 或 AsyncAPI contract、versioning 同 contract tests。
- [ ] 有由較粗粒度演進到更細服務的計劃，而唔需要重寫。
