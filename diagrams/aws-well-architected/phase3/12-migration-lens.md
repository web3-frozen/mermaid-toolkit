## 1. 對應 Lens 範圍

**Migration Lens** 聚焦雲端遷移：portfolio discovery/assessment、landing zone、network/security foundation、migration factory waves、data/server/application migration、validation/cutover、hypercare 和 legacy decommission（7 Rs）。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/migration-lens/

## 2. 圖解導讀

- **① Discover & Assess**：Migration Hub/Discovery 建立 application/dependency map；assessment 決定 7 Rs（retire/rehost/replatform/refactor/repurchase/retain/relocate）和 TCO；wave planning 按依賴/風險；baseline 量測現有 metrics/compliance。
- **② Foundation & Connectivity**：landing zone（OU/identity/guardrails）；DX/VPN/TGW/DNS 混合連線；security baseline（logging/KMS/policy）；migration tooling account（MGN/DMS/DataSync）。
- **③ Migration Factory (Waves)**：database/file migration（SCT/DMS/DataSync/Snow）；server rehost/replatform（MGN→EC2/containers）；application refactor（EKS/ECS/Lambda/event-driven）；wave execution/runbook/cutover rehearsal。
- **④ Target Architecture**：compute（EC2/EKS/ECS/Lambda Multi-AZ）、managed data（Aurora/DynamoDB/S3）、integration（API Gateway/EventBridge）、observability（CloudWatch/Config/SIEM）。
- **⑤ Validate, Cut Over & Decommission**：functional/performance test + parallel run；DNS/traffic shifting cutover 與 rollback runbook；hypercare/FinOps/rightsizing；legacy decommission 與 data archive/license exit。

## 3. 架構設計要點

- **Migrate in waves, not big bang**：先 low-risk/pilot workload 建立 factory pattern，再按依賴和 business criticality 分 wave。
- **Don't lift-and-shift blindly**：rehost 最快但可能保留 technical debt；replatform/refactor 要在 business case 和 timeline 中平衡。
- **Data migration 要有 reconciliation**：cutover 前做 row count/checksum/business validation；保留 rollback 和 dual-write/CDC 方案。
- **Security & compliance 先於 migration**：landing zone、logging、encryption、access control 要先行；data residency/classification 影響 target service 選擇。
- **TCO 與 exit plan**：migration 完成後檢查 orphan resource、授權、舊系統退役，避免 double-running 成本長期化。

## 4. 落地檢查表

1. 每個 application 有 assessment、7R 決策、dependency map、wave 和 owner。
2. Landing zone、network、security/logging baseline 已通過 acceptance。
3. 每個 wave 有 migration runbook、rehearsal、validation/reconciliation 和 rollback plan。
4. 有 migration KPI（wave burn-down、cutover success、RTO/RPO）和 issue escalation。
5. Legacy decommission 有 data archive/retention 和 license/cost exit 確認。
