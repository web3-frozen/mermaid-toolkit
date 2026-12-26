## 1. 對應框架範圍

**REL13：How do you plan for disaster recovery (DR)?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13.html

呢個能力涵蓋 workload 的 disaster recovery 規劃：由 business impact 推導 recovery objectives、選擇符合 RTO/RPO 而成本可接受的復原策略、在貼近真實情況下測試 failover、保持 recovery site 同 primary 一致，並自動化復原同時保留人手判斷同 abort 控制。對應 REL13-BP01 至 REL13-BP05。

## 2. 圖解導讀

### ① 復原目標
- 先做 **business impact analysis**，按業務損失、客戶影響同合規要求，為每個 workload 定 **RTO** 同 **RPO**。
- RTO/RPO 要同時考慮法規同合約責任，而唔係只按技術方便設定。
- DR 同 availability 唔同：availability 處理 workload component 故障，DR 處理整個 workload 的離散副本同災難後復原時間。

### ② 復原策略與準備
- 按 RTO/RPO 同成本選擇策略：**backup and restore**、**pilot light**、**warm standby** 或 **active-active**。
- 策略要能在可接受成本下達到目標；越接近 active-active，RTO/RPO 越短但成本同複雜度越高。
- 用 cross-Region data replication 保持資料副本，並在 recovery site 預先配置容量；唔好等災難發生才申請 quota 或開資源。
- 用 IaC 同 pipeline 保持 recovery site configuration parity，並以 drift check 及早偵測差異。

### ③ 測試與自動化
- Recovery 流程要有 DR runbook 同清楚 decision criteria，並盡量以 orchestration 自動化。
- 對低風險、定義清楚步驟用自動化；需要判斷的情況保留人手審批，同時提供 abort control，避免自動化失控。
- 定期執行 failover test，包括在 production 做受控測試，並實際量度結果是否符合 target RTO/RPO。
- 用測試結果持續修正策略、容量同 runbook；未測試的 DR plan 只係假設。

## 3. 架構設計要點

- **RTO/RPO 由業務影響推導**：唔好只按技術可行性設定；太鬆會令復原投資不足，太緊會令成本超過業務需要。
- **策略光譜取捨**：Backup and restore 最平但最慢；pilot light、warm standby 逐步加快；active-active 最快但最貴同最複雜。揀最低成本而達標的方案。
- **Recovery site parity**：只複製資料唔夠，設定、權限、quota、容量同版本都要一致；用 IaC 同 drift detection 減少 failover 時才發現差異。
- **測試包括 production**：只在文件或過細環境測試，會隱藏容量、權限同 timing 問題；受控 production failover test 才真正驗證 RTO/RPO。
- **自動化加人控**：自動化處理已知步驟，但保留人手判斷同 abort control；復原流程亦唔應依賴故障 Region 的 control plane，容量要預先配置。

## 4. 落地檢查表

- [ ] 每個 workload 有由 business impact 推導的 RTO 同 RPO，並考慮法規合約。
- [ ] 已選定符合 RTO/RPO 且成本可接受的 DR 策略。
- [ ] Recovery site 用 IaC 保持 parity，並有 drift 同 replication 監控。
- [ ] 定期做 failover test，包括 production 受控測試，並量度實際 RTO/RPO。
- [ ] 復原流程已自動化並備有人手審批同 abort control。
