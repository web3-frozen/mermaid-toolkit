## 1. 對應 Lens 範圍

**Financial Services Industry Lens** 聚焦金融機構 workload：數位渠道、支付/核心銀行、風險與詐騙分析、法規合規、資料保護、營運韌性與 DR。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/financial-services-industry-lens/

## 2. 圖解導讀

- **① Digital Channels & Edge**：mobile/web/partner API；CloudFront/WAF/Shield；API Gateway 做 mTLS/OAuth2/throttling；Cognito/企業 IdP 做 identity/MFA。
- **② Banking & Payment Services**：domain services（accounts/payments/cards）在 EKS/ECS/Lambda；Step Functions/EventBridge 處理 payment saga、reconciliation；Aurora/DynamoDB 做 ledger，保留 immutable audit；AWS Payment Cryptography 管理支付 HSM 金鑰。
- **③ Risk, Fraud & Analytics**：Kinesis + Lambda/SageMaker 做 real-time fraud scoring；Glue/Athena/Redshift 做 AML/KYC analytics；QuickSight/reporting 做法規報表。
- **④ Security, Compliance & Resilience**：Organizations/SCP + Config control objectives；Org CloudTrail + S3 Object Lock + Audit Manager evidence；KMS/CloudHSM/field-level encryption/tokenization；多 region DR（pilot light/active-passive）及 RTO/RPO 演練；Security Hub/GuardDuty/SIEM 交易監控。

## 3. 架構設計要點

- **Regulatory segmentation 與 auditability**：將受監管 workload 分帳戶/OU，資料分類、retention、residency 和存取審批要可證明；log 不可被 workload admin 刪除。
- **Payment data 最小化**：唔好儲存 full PAN/CVV；用 tokenization、Payment Cryptography/HSM、欄位級加密；金鑰輪換和 dual control。
- **Resilience by tier**：按 criticality 定 RTO/RPO；核心支付/ledger 需要 multi-region DR 和定期 failover 演練。
- **Fraud/AML real-time 與 batch 並存**：streaming scoring 用 Kinesis/Lambda；batch AML/regulatory reporting 用 Glue/Athena/Redshift；兩者共享 data lineage。
- **Third-party & change risk**：供應商/API 要有 due diligence、contractual SLAs、fallback；production change 要有 maker-checker 和審批。

## 4. 落地檢查表

1. 受監管資料有 classification、加密、tokenization、retention/residency 控制。
2. 所有 privileged access 有 MFA、least privilege、break-glass 和 audit trail。
3. 核心服務有 DR 設計和定期演練，符合 RTO/RPO 和監管要求。
4. Log/findings 集中到不可篡改 storage 和 SIEM，並有 alert/incident runbook。
5. AML/fraud models、報表和審計證據有 owner、版本控制和定期覆核。
