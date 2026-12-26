## 1. 對應框架範圍

**FND02: How do you manage identities, enforce least privilege, and protect access to accounts and resources?**（Identity and access management）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd02.html

本題涵蓋 workforce 身份集中化、root 帳戶保護、least privilege、organization guardrails、data perimeter，以及 workload 同 machine identity 嘅短期憑證聯邦（FND02-BP01 至 BP10）。

## 2. 圖解導讀

### Workforce Identity and Root Protection
- **Central identity provider + IAM Identity Center**：由單一權威 IdP 經 SSO/SCIM 同步 joiner/mover/leaver；人員唔直接開 IAM user，離職停用即時生效。
- **Root user**：每個帳戶 root 只用於極少數必須操作，設定硬件 MFA、移除 access key，並監控使用情況。
- **Break-glass access**：獨立於主要 IdP 嘅應急路徑（例如預先準備嘅緊急 role 或離線憑證），避免 IdP 故障時連管理員都入唔到。

### Least Privilege and Organization Guardrails
- **IAM roles and policies**：權限預設最小化，經 role 同 policy 授予，配合 permission boundaries 限制上限。
- **SCPs and permission guardrails**：喺 Organizations 層設定 organisation-wide 邊界，唔靠單一應用團隊自律。
- **Data perimeter**：用 trusted identities、trusted resources、trusted networks（例如 `aws:PrincipalOrgID`、VPC endpoint、resource policy）防止未授權跨邊界存取。
- **Access Analyzer and reviews**：用 IAM Access Analyzer、Access Advisor 同定期 review 收窄長期未用權限，並清理舊 role/policy。

### Workload and Machine Identity
- **Workload IAM roles**：應用程式同 EC2/ECS/Lambda 用 role + STS 短期憑證，取代長期 access key。
- **OIDC federation**：CI/CD 同外部 workload 用 OIDC trust policy 換取短期憑證，唔好硬編碼 key。
- **Secrets Manager**：剩餘 long-lived secret 要入 inventory、有 owner、按既定週期輪換。

### Audit and Credential Hygiene
- **CloudTrail and credential reports**：定期審計憑證使用、偵測異常、按時間表輪換 secret 同 key。

## 3. 架構設計要點

- **集中身份、分散授權**：登入經中央 IdP，但授權用 per-account permission sets + IAM roles，按環境分層。
- **Guardrails 同授權分離**：SCPs、data perimeter 獨立於個別 permission grant，即使有人誤授權都唔會突破組織邊界。
- **短期憑證優先**：任何 workload、CI/CD、cross-account 存取都用 role chaining / OIDC federation；真係無可避免嘅 long-lived key 要有 inventory 同輪換。
- **Break-glass 必須獨立**：應急路徑唔可以依賴同一 IdP 或同一帳戶，並要定期演練同監控使用。
- **持續收斂權限**：將「review 後減權」制度化（Access Analyzer findings 自動開 ticket），唔好審計時只係產生報告。

## 4. 落地檢查表

- [ ] Workforce 登入全部經中央 IdP + IAM Identity Center，MFA 已對特權用戶強制執行。
- [ ] 所有帳戶 root 已鎖定（無 access key、硬件 MFA），並設定 alternate contacts。
- [ ] 組織層 SCPs 同 data perimeter controls 已生效，涵蓋 security/audit 帳戶。
- [ ] Workload 同 CI/CD 已改用 role / OIDC 短期憑證，無未登錄嘅 long-lived access key。
- [ ] Break-glass 流程獨立於主要 IdP，並有定期演練同 alarm。
