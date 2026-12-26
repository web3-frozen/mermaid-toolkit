## 1. 對應 Lens 範圍

**Government Lens** 聚焦政府機構數位服務：公民/機構 access、身分聯邦、資料主權與 classify、open data、case management、合規審計、網路隔離和 continuity。實際 data residency/sovereignty 和採購要求按地區法規調整（例如部分地區需要用特定 region/partition）。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/government-lens/

## 2. 圖解導讀

- **① Citizen & Agency Access**：公民 portal/mobile、agency/partner systems；CloudFront/WAF/Shield；Cognito/government IdP/MFA/federation。
- **② Government Digital Services**：portal/case management（EKS/ECS/Lambda）；benefit/permit workflow（Step Functions/EventBridge）；open data APIs（API Gateway/S3）；citizen notification（SES/SNS/Pinpoint）。
- **③ Sovereign & Classified Data**：secure landing zone（專用 accounts/OU）；encrypted Aurora/DynamoDB/S3；records/archive 用 S3 Object Lock/Glacier；policy/program analytics（Glue/Athena/QuickSight）。
- **④ Governance, Compliance & Resilience**：Control Tower + Config + Audit Manager；private network/VPC endpoints/central egress inspection；Multi-AZ + region DR/backup；GuardDuty/Security Hub/Macie/Detective/SIEM。

## 3. 架構設計要點

- **Data sovereignty & residency**：依法律要求選 region、隔離 accounts、控制 cross-border replication；記錄資料分類和處理位置。
- **Identity assurance levels**：按 service risk 決定 MFA/identity proofing/federation；高風險 transaction 要 step-up auth。
- **Transparency & auditability**：decisions、eligibility rules、case actions 要可解釋和可審計；保留 audit trail 和 retention policy。
- **Accessibility & inclusion**：public-facing portal 要符合 accessibility（WCAG）和多語言/低頻寬；邊緣 caching 減少 load。
- **Continuity**：essential services 要 Multi-AZ/DR 和 offline fallback runbook；定期演練並公開 status/notification 流程。

## 4. 落地檢查表

1. Region/data residency、account 隔離、加密和 retention 符合適用法規。
2. Citizen/agency identity 有 MFA/step-up/federation；privileged access 有 least privilege 和 audit。
3. Essential services 有 Multi-AZ/DR、backup restore 測試和 continuity runbook。
4. Compliance evidence 自動收集（Config/Audit Manager/CloudTrail），並有 SIEM/incident response。
5. Public services 有 accessibility、rate limit/WAF 和 open data 安全審查。
