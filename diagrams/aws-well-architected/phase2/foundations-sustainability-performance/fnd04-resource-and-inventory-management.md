## 1. 對應框架範圍

**FND04: How do you maintain visibility, control, and governance over resources, configurations, and assets across accounts and Regions?**（Resource and inventory management）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd04.html

本題涵蓋標準化 attribution、組織級 inventory 同依賴視圖、共享 pattern 儲存庫、patch 同 service quota 管理，以及集中備份、跨 Region replication／failover 同 resilience testing（FND04-BP01 至 BP08）。

## 2. 圖解導讀

### Attribution and Organization Inventory
- **Tag policies**：用 Organizations tag policies 強制標準 attribution tags（owner、app、env、cost center），令 cost、security、capacity 決策有可靠維度。
- **Resource Explorer and AWS Config**：持續收集跨帳戶、跨 Region 資源配置，而唔係靠定期匯出或試算表快照。
- **Service Catalog AppRegistry**：記錄應用程式與資源嘅擁有權同依賴關係，incident 時可快速定位影響面。

### Shared Patterns and Operating Envelope
- **Curated shared patterns**：將 security-vetted、versioned 嘅 IaC modules／blueprint 放入內部 registry 或 Service Catalog，令合規路徑成為最易行嘅路徑。
- **Patch Manager and Inspector**：統一 OS 同容器 patching baseline，配合 Inspector 發現漏洞，唔使每個 workload 自己發明流程。
- **Service Quotas**：主動監控 quota 使用率同 headroom，提前申請提升，避免擴容或 failover 時撞 quota。

### Centralized Backup and Cross-Region Resilience
- **AWS Backup**：用 central vault、backup policies 同 cross-account/cross-Region copy 建立隔離嘅復原點。
- **Cross-Region replication and failover**：提供標準 replication pattern、multi-Region shared services 同協調好嘅 failover 流程，workload 團隊繼承而唔係由零設計。

### Resilience Validation
- **Fault injection experiments**：用 AWS Fault Injection Service 演練 AZ／Region 故障、依賴失效等情境。
- **Restore and failover drills**：定期做實際 restore 同 failover，將發現反饋到 shared patterns 同 backup 設計，令復原能力由「聲稱」變成「驗證過」。

## 3. 架構設計要點

- **Inventory 要 continuous 同 authoritative**：用 Config／Resource Explorer 等托管服務持續更新，並以 enforced tagging 保證 attribution 一致。
- **降低 shared pattern 採用門檻**：pattern 要易發現、文件齊、有彈性；太 rigid 會令團隊私下自建，中央標準反而被繞過。
- **Quota 同 patch 當 foundation concern**：中央監控同流程可避免逐個 workload 重複處理，亦減少 failover 時嘅意外。
- **備份要隔離**：backup vault 用 cross-account copy 同獨立權限，防止單一帳戶被入侵或誤刪時連備份都失去。
- **復原能力靠演練證明**：定期 restore/failover/fault injection，記錄 RTO/RPO 實測結果並驅動改善。

## 4. 落地檢查表

- [ ] 所有資源有強制 attribution tags，並可在組織級 inventory 查到 owner 同依賴。
- [ ] 常用 infrastructure 由 versioned shared patterns 提供，並有 security review 流程。
- [ ] Patching baseline 同漏洞掃描覆蓋所有作業系統、容器同 runtime。
- [ ] Service Quotas 有使用率 alarm 同 headroom 檢視，critical quota 已預先提升。
- [ ] Central backup、cross-Region replication 同 restore/failover 演練有定期執行同紀錄。
