## 1. 對應 Lens 範圍

**Healthcare Industry Lens** 聚焦醫療工作負載：病人/臨床渠道、FHIR/HL7 interoperability、clinical data lake、PHI（protected health information）保護、analytics/ML、合規與營運韌性（例如 HIPAA-like 要求；實際適用法規按地區）。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/healthcare-industry-lens/

## 2. 圖解導讀

- **① Patient & Clinician Channels**：病人 portal/mobile/telehealth、clinician workstation/EHR、lab/imaging/payer APIs；CloudFront/WAF、Cognito/enterprise IdP。
- **② Interoperability & Integration**：AWS HealthLake 儲存 FHIR R4；API Gateway/EventBridge 處理 HL7/FHIR events；ECS/Lambda/MQ 做整合；consent/access control 按病人/角色限制。
- **③ Clinical & Operational Data**：S3 + Glue Catalog clinical data lake；HealthImaging 存 DICOM；EHR/claims/scheduling；Comprehend Medical/Macie 做 de-identification/PII discovery。
- **④ Analytics, Research & ML**：Athena/Redshift population health；SageMaker/Bedrock clinical ML；quality/compliance reporting。
- **⑤ PHI Protection & Compliance**：每一 hop 用 KMS + TLS，必要時 field-level encryption；CloudTrail/Config/Audit Manager 保留 evidence；GuardDuty/Security Hub/Macie/Inspector；backup + cross-region DR。

## 3. 架構設計要點

- **PHI data minimization**：只用必要 PHI；分析/research 用去識別化資料；所有 PHI 欄位有 classification、masking、access log。
- **Consent 與 least privilege**：按病人同意、臨床角色、care team relationship 授權；break-glass 要 audit/alert。
- **Interoperability 標準化**：FHIR/HL7 schema validation、versioning、idempotency；用 HealthLake 或 FHIR server，避免自建複雜醫療標準實作。
- **Availability vs compliance**：臨床關鍵系統要 Multi-AZ / DR，備份加密且定期 restore test；log retention 符合法規。
- **Secure de-identification**：去識別化需要專家/流程驗證；唔好單靠 regex；Comprehend Medical 只係輔助。

## 4. 落地檢查表

1. PHI 有登記、分類、加密（at rest/in transit）、存取控制和 retention policy。
2. Consent、角色為本 access、break-glass 和 audit logging 已落實。
3. FHIR/HL7 integration 有 schema validation、versioning、error handling 和 monitoring。
4. Clinical data lake 已分離 raw/去識別化/consumption zone；研究/ML 只用核准資料。
5. Backup/DR、restore test、incident response 和法規報告流程已演練。
