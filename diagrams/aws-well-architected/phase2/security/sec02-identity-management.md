## 1. 對應框架範圍

Security Pillar — **SEC02: How do you manage identities for people and machines?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec02.html

本題涵蓋身分識別與驗證：盤點所有 principal 及其使用情境、集中化 identity provider、盡量採用短效憑證、安全存放與輪替必要密鑰，並定期稽核憑證。授權與資源存取權限本身屬於 SEC03，不在本題範圍。

## 2. 圖解導讀

### ① Identify Principals & Use Cases
- 先區分 **Workforce & External Users**、**Partner Systems**、**Service Accounts & Devices**、**Devices & Edge Fleets** 與 **AI Agents & Automated Workflows**，再依敏感度決定驗證強度（SEC02-BP01）。
- **AI Agents** 是獨立類別：agent 會代人類或系統執行動作，權限應取「原始 principal 權限」與「任務所需權限」的交集，每個委派 session 設時限，並同時記錄 agent 動作與發起人（SEC02-BP01）。

### ② Central Identity & Credentials
- **Central Identity Provider**（SAML / OIDC / SCIM）作為人員與機器身分的單一真實來源，讓 onboarding、offboarding 與 MFA 控制一致（SEC02-BP04）。
- **IAM Identity Center** 管理 workforce SSO 與 permission sets，避免建立長期 IAM user。
- **Workload Identity Federation** 透過 IAM Roles、OIDC 或 IRSA / Pod Identity，讓應用程式與 CI/CD 取得 **Temporary Credentials**（SEC02-BP02）。
- **AWS Secrets Manager** 存放必須長期存在的密鑰，存取需加密、最小權限、可稽核並支援輪替（SEC02-BP03）。

### ③ Audit, Rotation & Lifecycle
- **Credential Audit** 定期檢視 IAM credential report、access advisor 與未使用身分，清理 orphaned identities（SEC02-BP05）。
- **Strong Authentication** 依使用情境強制 MFA，並持續確認控制沒有失效。
- **Periodic Rotation** 為少數長效密鑰與第三方憑證定義輪替週期。
- **Secret Scanning** 在 repo 與 pipeline 掃描外洩密鑰，避免長期 access key 進入原始碼或設定檔。
- **AWS CloudTrail** 保留身分活動證據，支援調查與異常偵測。

## 3. 架構設計要點

- **人員與機器分流**：人員走 IdP + IAM Identity Center，機器與 workload 走 role federation / OIDC，避免以同一套長期密碼或 access key 處理所有 principal。
- **短效憑證優先**：以 STS、IRSA、Pod Identity 取代靜態密鑰；真有必要保留長效密鑰時，放入 Secrets Manager 並設定自動輪替。
- **集中身分、減少應用自建帳號**：集中 IdP 降低多套登入與憑證外洩風險，但需處理 tenant、session 與外部客戶身分的設計。
- **驗證強度與敏感度匹配**：高敏感操作要求 phishing-resistant MFA 或更強因子，低風險例行操作避免過度摩擦。
- **AI agent 身分治理**：以 task-scoped、time-bound delegation 為原則，保存 initiating principal 與 agent 的審計軌跡，便於追蹤與撤銷。
- **持續盤點而非一次設定**：將憑證與未使用身分檢查納入例行安全 review，避免權限與帳號隨時間累積。

## 4. 落地檢查表

- [ ] 所有 principal（人員、機器、partner、agent）已盤點，並記錄其驗證方式與生命週期。
- [ ] 人類登入統一經企業 IdP 與 IAM Identity Center，並強制 MFA。
- [ ] 工作負載與 CI/CD 使用 temporary credentials，沒有散落的長期 access key。
- [ ] 必要密鑰存於 Secrets Manager，具備最小權限、加密、稽核與輪替政策。
- [ ] 定期稽核 credential report、未使用身分與外洩密鑰；AI agent 的委派權限與時限受控且可追溯。
