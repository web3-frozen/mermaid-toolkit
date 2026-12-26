## 1. 對應框架範圍

**REL10：How do you use fault isolation to protect your workload?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel10.html

呢個能力講點樣用 fault isolation 限制故障影響範圍：將 compute 同 data 部署到多個獨立 location、為必須留在單一 location 的 component 自動化復原，並將 workload 分割成互相獨立、有大小上限的 cell。對應 REL10-BP01 至 REL10-BP03。

## 2. 圖解導讀

### ① 多位置部署
- Production workload 至少要跨兩個 isolated location，**Multi-AZ** 係常見 baseline；單一 AZ 故障唔應該令整個 workload 停止服務。
- **Multi-Region** 只在 resilience requirement、法規或極低 RTO 需要時才採用，避免為咗架構而架構，帶來不必要成本同複雜度。
- 位置策略要配合 workload 的 resilience 要求；正常運行時避免跨 Region 同步呼叫，否則一個 Region 故障會經同步路徑拖死另一個 Region。

### ② 單位置組件復原
- 部分 component 可能因技術或法規限制留在單一 location；呢類 component 要有自動化、已測試的 rebuild path。
- 用 backup 同 restore 流程滿足其 RTO/RPO，並定期驗證。
- 各 location 之間要保持 configuration parity，用 drift detection 及早發現部署或設定不同步。
- 定期測試 failover 同 cell 隔離，確認 traffic 真係可以切走。

### ③ 艙壁與 Cell 架構
- 將 workload 分割成 independent cell，每個 cell 內完整運作、cell 之間唔共享 state；一個 cell 故障只影響部分 request。
- Cell size 要有上限並視為 reliability control；增長靠增加 cell，而唔係不斷擴大現有 cell。
- 用 cell router 將 tenant 或 request 映射到 cell；cell 故障時將 traffic 轉到健康 location 或 cell。
- 艙壁架構將 blast radius 限制在可控範圍，但會增加 routing、部署同營運複雜度。

## 3. 架構設計要點

- **先 Multi-AZ，再考慮 Multi-Region**：大部分 workload 用 Multi-AZ 已足夠；過早 Multi-Region 會增加成本、資料一致性同部署困難。
- **避免跨 Region 正常耦合**：正常路徑依賴另一個 Region 會令故障跨區擴散，亦增加 latency；分區設計要讓每個 Region 獨立服務本地需求。
- **單位置 component 要自動重建**：唔可以只靠人手 runbook；要有已測試自動化、backup 同清楚 RTO/RPO。
- **Cell 要真隔離**：cell 之間共享 database、cache 或 message bus 會令故障穿透艙壁；cell size 無上限會令 blast radius 隨增長擴大。
- **位置之間要保持 parity**：部署、設定同資料不同步，會令備援位置在真正 failover 時接唔到流量；用 IaC 同 drift check 維持一致。

## 4. 落地檢查表

- [ ] Production workload 跨至少兩個 AZ，位置策略符合 RTO/RPO 要求。
- [ ] 正常運行路徑冇跨 Region 同步依賴造成耦合。
- [ ] 單位置 component 有自動化 rebuild、backup 同已測試復原程序。
- [ ] Cell 之間冇共享 state，cell size 有明確上限同增長策略。
- [ ] 各 location 有 configuration parity 檢查，並定期測試 failover 同隔離。
