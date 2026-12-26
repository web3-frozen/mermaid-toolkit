## 1. 對應框架範圍

**REL01：How do you manage service quotas and constraints?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel01.html

呢個能力涵蓋 service quotas 與 resource constraints 的盤點、監控同管理：分辨可申請調高的 adjustable quota 同固定不變的 fixed constraint、跨 account 同 Region 追蹤使用量、用架構容納固定限制、自動化 quota 管理，並為 failover 保留足夠 headroom。對應最佳實務 REL01-BP01 至 REL01-BP06。

## 2. 圖解導讀

### ① 盤點與分類
- **Service Quotas** 提供每個 account 同 Region 的 quota 現值同用量；**AWS Trusted Advisor** 的 service limit checks 幫手快速搵到接近上限的資源。
- 設計時要把 workload 依賴的 quota 逐項分類：可調整 quota 用監控同申請處理；固定 constraint，例如網路頻寬、message size 或 attachment 上限，要當成架構輸入，透過 sharding、compression、cell 或拆 account 去容納。
- **AWS Organizations** 提供 account inventory，作為跨帳號盤點同 reconciliation 的基礎。

### ② 監控與跨區治理
- 用 **CloudWatch** 追蹤 quota utilization；alarm 要設在 ceiling 之前，而唔係到頂先響，並預留時間俾 **AWS Support** 審批 increase request。
- 每個 quota alarm 要有 named owner 同 response runbook，否則 alert 響完都無人跟進。
- 跨 account、跨 Region 做 quota reconciliation，特別檢查 DR Region 同 failover 後承接的峰值負載；已終止但未釋放的資源仍然計入 quota。
- 固定限制透過架構調整，例如分片、拆細大物件、用多個 account 或 cell 分散。

### ③ 自動化與容量保障
- 用 **EventBridge 同 SNS** 將 alert 路由到 ticket 或自動化流程，再經 **Service Quotas API** 提交 increase request，由 **AWS Support** 處理需要人手審批的個案。
- 追蹤已終止資源的 quota release，避免 failover 時 quota 被舊資源佔住而開唔到新資源。
- 將 quota gate 放入 deployment pipeline，喺 IaC 或 architecture review 階段已檢查 quota 同 headroom。

## 3. 架構設計要點

- **固定 vs 可調**：fixed constraint 唔可以靠開 ticket 解決，要在設計階段用 partition、compression、async batch 或 cell 拆細去避開；adjustable quota 就用監控、owner 同自動申請處理。
- **Headroom 設計**：alarm threshold 要早於上限，同時預留 failover 所需跨區容量；代價係平時使用率較低，但換來災難時真正開得到資源。
- **跨帳號一致性**：用 Organizations 同集中 pipeline 對齊 quota，避免 secondary Region 停留喺 default quota；多 account 提升隔離，但 quota 數量同治理成本會上升。
- **自動化請求**：Service Quotas API 可處理大量重複申請，但支援範圍同審批時間要納入容量計劃，唔好假設即時生效。
- **清理生命週期**：將資源終止同 quota 釋放納入 runbook 同 pipeline，尤其 failover 前要確認舊資源唔再佔 quota。

## 4. 落地檢查表

- [ ] 每個 account 同 Region 都有 adjustable quotas 同 fixed constraints 清單，並標明 owner。
- [ ] Quota utilization alarm 設在 ceiling 之前，且有清楚 routing 同 response runbook。
- [ ] Failover Region 的 quota 同 headroom 足以承接 peak load。
- [ ] 新 workload 或架構改動在 pipeline 內有 quota check gate。
- [ ] 定期檢視已終止資源的 quota 釋放情況。
