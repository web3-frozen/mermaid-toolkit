## 1. 對應框架範圍

Security pillar 對應 **11 個問題（SEC01–SEC11）**：安全工作負載、identity、permissions、detection、network、compute、data classification、at-rest/in-transit data protection、incident response、application security。  
官方入口：https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html

## 2. 圖解導讀

### ① Security Governance & Accounts
- **Organizations / OU / SCP / RCP**：用多帳戶分離環境與 blast radius，並以 SCP/RCP 做 preventive guardrails。
- **Control Tower**：建立 landing zone baseline（account vending、logging、guardrails）。
- **Log Archive / Audit accounts**：集中保存 log 與安全 findings；workload 管理員唔應該有權刪除。
- **Config / Audit Manager**：持續評估 resource 合規、產出審計證據。

### ② Identity & Permissions
- 企業 IdP 透過 SAML/OIDC 接入 IAM Identity Center；使用者唔直接建立 IAM user。
- **Permission Sets + IAM Roles + Permission Boundaries** 實施 least privilege，並按 lifecycle 自動調整。
- Secrets Manager / KMS 管理密碼與金鑰；application 用 temporary credentials（IRSA / Pod Identity / OIDC）。

### ③ Network, Compute & Data Protection
- Edge 層 CloudFront + WAF 防 DDoS/L7 攻擊。
- 內部用 private subnets、VPC endpoints、security groups、Network Firewall 分區與檢查流量。
- Compute 用 hardened base image、patch management、Inspector 掃描漏洞。
- Data 用 KMS 加密、TLS/ACM、S3 Block Public Access、Macie 發現敏感資料。

### ④ Detection, Logging & Incident Response
- Organization CloudTrail、VPC Flow Logs、immutable log archive。
- GuardDuty、Security Hub、Config、Inspector、Access Analyzer 集中 findings 到 SIEM/Security Lake。
- Incident response plan 包含角色、escalation、forensics、playbook 和自動隔離機制；事後檢討改善 control。

## 3. 設計決策與取捨

- **Preventive vs Detective**：SCP/Network Firewall 等 preventive control 減少攻擊面；GuardDuty/Security Hub 等 detective control 提供可視性，兩者互補。
- **Centralize vs Autonomy**：identity、logging、security tooling 集中管理；workload team 保留應用層 security ownership。
- **Security 要 shift left**：threat modeling、SAST/IaC scan、dependency scan 放入 CI，而唔係上線前才檢查。

## 4. 落地檢查表

1. Root user 鎖定、MFA、alternate contacts；無長期 access key。
2. IdP + IAM Identity Center 接管所有人類登入；machine identity 用 role federation。
3. SCP/RCP/Config rules/Network Firewall/private endpoints 已按 data classification 設定。
4. CloudTrail org trail、GuardDuty、Security Hub、Config、Inspector、Macie 已啟用並集中。
5. 有定期演練的 incident response runbook、forensics 程序和 post-incident process。
