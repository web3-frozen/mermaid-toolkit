## 1. 對應框架範圍

**REL09：How do you back up data?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09.html

呢個能力涵蓋 workload 資料備份：識別同分類每個 data source、決定備份或由來源重製、以自動化備份滿足 RPO/RTO、加密同隔離備份存取、保留 immutable copy，並定期測試復原。對應 REL09-BP01 至 REL09-BP05。

## 2. 圖解導讀

### ① 資料盤點與目標
- 列出 workload 的全部 data source，按 criticality 分類；唔係所有資料都要備份，部分可以從 authoritative source 重製。
- 為每個 data source 定 RPO 同 RTO，再據此決定 backup frequency、retention 同復原方法。
- 用單一頻率處理所有資料會滿足唔到最關鍵資料的 RPO，亦可能浪費成本。

### ② 自動備份與隔離
- 用 **AWS Backup** 集中管理 backup plan 同 policy；資料庫用 snapshot 同 point-in-time recovery。
- 自動執行備份，並對備份失敗設 alarm；人手備份漏做通常要到需要復原時才發現。
- 用 **KMS** 做 at-rest 同 in-transit encryption；備份 copy 經 cross-Region 同 cross-account 複製。
- 用 **Vault Lock** 或 Object Lock 建立 immutable copy；備份存取權限要同 production 分開，避免 production credential 被入侵時同時失去資料同備份。
- 將備份集中到獨立備份帳號，配合最小權限同隔離 KMS key。

### ③ 驗證與復原
- 定期執行 restore test，確認備份完整同資料正確，並量度實際恢復時間是否符合 RTO、資料損失是否符合 RPO。
- 為 cyber resilience 設計隔離復原環境，攻擊後仍可由乾淨 immutable copy 復原。
- 將 restore 結果同備份 alarm 納入營運檢視，持續修正 backup policy。

## 3. 架構設計要點

- **按 criticality 定 RPO/RTO**：唔同資料有唔同備份頻率同 retention；代價係分類同政策管理工作量增加，但避免過度或不足保護。
- **備份存取要隔離**：若備份用 production 同一組 credential 或同一帳號權限，一次入侵就可以刪除或加密備份；獨立備份帳號同 cross-account copy 係關鍵控制。
- **Immutable 同 encrypted**：Vault Lock 防止備份被篡改或刪除，KMS 保護靜態資料；要妥善管理 key 權限同復原程序。
- **自動化加 alarm**：備份自動化係基本，但必須有失敗 alarm 同 owner，否則靜默失敗。
- **復原要實測**：備份存在唔等於可復原；定期 restore test、量度 RTO/RPO、檢查資料完整性，才會知道 backup 真係有效。

## 4. 落地檢查表

- [ ] 已盤點全部 data source、criticality、RPO/RTO 同備份或重製決定。
- [ ] 備份自動執行，失敗有 alarm 同 owner 跟進。
- [ ] 備份已加密，並經 cross-account 或 cross-Region copy 隔離。
- [ ] 關鍵備份有 immutable copy，存取權限與 production 分離。
- [ ] 定期 restore test，量度 RTO/RPO 並記錄結果。
