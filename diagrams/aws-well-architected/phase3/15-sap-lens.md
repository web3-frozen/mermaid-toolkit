## 1. 對應 Lens 範圍

**SAP Lens** 聚焦 SAP on AWS workload：SAP HANA、NetWeaver/S4HANA application tier、高 IOPS storage、hybrid connectivity、backup/DR、security、automation、observability 和 cost optimization。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/sap-lens/

## 2. 圖解導讀

- **① Users & Connectivity**：business users/SAP GUI/Fiori；ALB/API Gateway/WAF/SSO；Direct Connect/VPN/TGW/DNS；SAP BTP/partner integration/EventBridge/MFT。
- **② SAP Application Tier**：SAP NetWeaver/S4HANA app servers（ASCS/ERS）、Fiori/Gateway front-end、SAP BTP integration；Launch Wizard/SSM 自動化部署與設定。
- **③ SAP HANA & Storage**：SAP HANA scale-up/scale-out、Multi-AZ；FSx/EBS high IOPS storage；AWS Backup/Backint snapshot & log backup；S3 archive/document store。
- **④ Security, Resilience & Operations**：KMS/IAM/Secrets Manager；CloudWatch/SAP monitoring/OS & HANA alerts；pilot light/warm standby cross-region DR；patch/update orchestration（SAP notes/OS hardening）。

## 3. 架構設計要點

- **HANA sizing 要實測**：用 SAP certification 支援的 instance types，按 memory/IOPS/throughput 選；保留 buffer 和 growth；Graviton/aqua? 以 SAP 認證為準。
- **High availability & DR**：HANA Multi-AZ/system replication、ASCS/ERS cluster；DR tier 按 RTO/RPO；定期 backup restore 和 DR drill。
- **Network latency**：SAP app ↔ HANA 要低延遲同區部署；on-prem integration 用 DX/VPN、private endpoints。
- **Security & compliance**：SAP 系統通常係 core financial/operational data；要分帳戶/VPC、least privilege、加密、audit log、patch management。
- **Cost optimization**：SAP license 和 instance 大；用 Savings Plans/RI/rightsizing、非生產環境 schedule stop、archive 資料；但唔好犧牲 HA/DR 認證要求。

## 4. 落地檢查表

1. SAP HANA/NetWeaver instance type 經認證、sizing 有 benchmark 和 growth plan。
2. HA/DR 架構、backup/restore、DR drill 符合 RTO/RPO；跨 region 設計已驗證。
3. Network 低延遲、DX/VPN/TGW、DNS 和 partner integration 有冗餘與監控。
4. Security：KMS/IAM/Secrets、network isolation、audit logging、patch 流程已落實。
5. Cost：非生產 scheduling、Savings Plans/RI/rightsizing、archive/retention 有定期 review。
