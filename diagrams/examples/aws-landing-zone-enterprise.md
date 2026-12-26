## 1. 情境與目標

這是一個 **企業級 AWS Landing Zone 參考架構**，目標不是畫單一應用，而是定義一個可以**安全地承載多個團隊、多個環境、多個工作負載**的雲端基礎平台。

核心目標：

- **帳戶隔離**：用 AWS Organizations 多帳戶（multi-account）作為 blast radius 與帳單邊界。
- **集中治理**：由 Control Tower / Organizations / SCP / RCP 定義 baseline guardrails。
- **集中身分**：企業 IdP（Entra ID / Okta）透過 IAM Identity Center 聯邦登入，使用者不直接持有長期 IAM user key。
- **集中安全與日誌**：Log Archive + Audit OU 集中收集 CloudTrail、Config、GuardDuty、Security Hub、Macie、Inspector findings。
- **Hub-and-spoke 網路**：Transit Gateway + Network Firewall 統一 ingress/egress 與東西向檢查。
- **工作負載帳戶隔離**：Prod / Non-Prod OU 之下每個 workload 有自己的帳戶與 VPC，透過 private subnets + endpoints 存取。
- **可重複交付**：IaC（CloudFormation StackSets / Terraform）+ CI/CD OIDC 短暫憑證部署。

## 2. 架構圖導讀（①–⑧）

| 編號 | 區域 | 主要元件 | 職責與關鍵控制 |
|------|------|----------|----------------|
| ① | Governance - Management Account | Control Tower、Organizations、AFT、Central IaC | 建立 landing zone baseline、OU 結構、帳戶委派（account vending）、SCP/RCP/tag policy 分發 |
| ② | Identity & Access | Enterprise IdP、IAM Identity Center、Permission Sets | SAML/SCIM 聯邦認證、role-based access；break-glass、MFA 與 session logging 必須獨立管理 |
| ③ | Security OU - Log Archive & Audit | Log Archive Account、Audit Account、SIEM/SOAR | 組織級 CloudTrail + S3 Object Lock 防篡改；GuardDuty/Security Hub/Config/Macie/Inspector 集中管轄 |
| ④ | Security OU - Encryption & Backup | KMS Multi-Region Keys、AWS Backup Vault | KMS 組織金鑰、跨帳戶/跨區域備份副本；備份 vault 用 vault lock / resource policy 隔離 |
| ⑤ | Infrastructure OU - Network Hub | Transit Gateway、Network Firewall、Route 53 Resolver、Direct Connect/VPN | 集中 ingress/egress、東西向流量檢查、Private DNS + DNS Firewall；on-prem 經 DX/VPN 接入 |
| ⑥ | Shared Services / Delivery | Managed AD/DNS/NTP、ECR/CodeArtifact、Central CI/CD | 共用基礎服務；CI/CD 以 GitHub Actions OIDC 換取短暫 AWS credentials，不使用長期 access key |
| ⑦ | Workloads OU - Prod / Non-Prod | Prod / Non-Prod VPCs、EKS/ECS/RDS/Lambda | 每個 workload / environment 獨立帳戶與 VPC；private subnets、VPC endpoints、Multi-AZ 部署 |
| ⑧ | Guardrails Across All OUs | Preventive、Detective、Data Perimeter、FinOps、Resilience | SCP/RCP 預防控制；Config Rules + Security Hub + GuardDuty 偵測控制；S3 BPA、KMS、PrivateLink 資料邊界；成本分攤與 DR runbook |

## 3. 關鍵流量

- **Internet ingress**：`Users → CloudFront + WAF → Production VPC → Prod App`；不直接暴露 application subnet。
- **On-premises**：`Branch / Data Center → Direct Connect or Site-to-Site VPN → Transit Gateway → Network Firewall → Workload VPC`。
- **Centralized egress**：workload 經 Transit Gateway 到 inspection VPC / Network Firewall，再經 NAT/egress gateway 出 internet。
- **Deployment**：`CI/CD (OIDC) → IAM Role in target account → EKS/ECS/Lambda / RDS`；權限按 OU/account 範圍收斂。
- **Security telemetry**：workload logs / flow logs → Log Archive；GuardDuty / Config / Security Hub findings → Audit / SIEM → 告警與 SOAR 自動化。

## 4. Account 與 OU 設計

建議至少有以下的 OU 分層：

- **Security OU**：Log Archive、Audit（可由 Security Hub / GuardDuty delegated admin 管理）。
- **Infrastructure OU**：Network Hub（Transit Gateway / Firewall / DNS）、Shared Services（AD / registry / CI/CD）。
- **Workloads OU**：再分 Prod OU 與 Non-Prod OU；每個 workload/environment 一個 account，避免共享過多權限。
- **Sandbox OU**：實驗用帳戶，套用較嚴格的 network/egress 限制與預算 guardrail。
- **Suspended OU**：離職/退役帳戶隔離區，保留審計資料後再關閉。

**設計取捨**：多帳戶會增加跨帳戶 IAM、VPC peering/TGW、resource sharing 的複雜度，但換來清晰 blast radius、審計邊界與成本歸屬；對企業規模幾乎是標準做法。

## 5. 身分與存取

- 使用 IAM Identity Center 作為統一登入入口；Permission Sets 按角色（admin / developer / read-only / security-auditor）映射到 account OU。
- 應用程式呼叫 AWS API 時使用 IAM Role（例如 IRSA / EKS Pod Identity / GitHub OIDC），避免 access key。
- Break-glass 帳號需要獨立 MFA、session logging 與 alarm；不要日常使用。
- 定期檢查 IAM Access Analyzer findings 與 unused permissions。

## 6. 安全與 Guardrails

- **Preventive**：SCPs 限制可用 region / 高風險服務；RCPs 限制跨組織資源存取；阻擋 public S3、停用 IMDSv1。
- **Detective**：Config Rules、Security Hub、GuardDuty、Macie、Inspector、Access Analyzer findings 集中到 Audit account。
- **Data Perimeter**：S3 Block Public Access、KMS 加密、VPC endpoints / PrivateLink、resource policies 只允許 trusted principal。
- **Logging integrity**：CloudTrail organization trail + S3 Object Lock；Log Archive 與 Audit 帳戶隔離，workload 管理員無權刪除。
- **Network inspection**：Transit Gateway + Network Firewall 集中檢查 ingress/egress 與跨 segment 流量。

## 7. 可靠性、備份與 FinOps

- Workload 跨 Multi-AZ 部署；RDS/EKS 層面設計 health check、autoscaling 與 failure isolation。
- **AWS Backup**：集中 backup policy，跨帳戶 / 跨區域 copy；用 vault lock 防惡意刪除。
- **DR**：定義 RTO / RPO、region failure runbook、定期 game day 演練。
- **FinOps**：強制 tag policy（owner、cost-center、environment），用 cost allocation tags 與 budgets；定期 rightsizing 與 Savings Plans 評估。

## 8. 落地順序建議

1. **Foundation**：Organizations / OU、Control Tower、IAM Identity Center、central logging、baseline SCP/RCP。
2. **Network**：Transit Gateway、Network Firewall、DNS Resolver、DX/VPN、VPC endpoints 標準模板。
3. **Shared services**：CI/CD OIDC、artifact registry、account vending / IaC pipeline。
4. **Pilot workload**：選一個風險較低 workload 做完整 onboarding 驗收。
5. **Scale**：逐步把 workload 搬入 account-per-environment 模型，持續改善 FinOps 與 resilience。

## 9. 假設與待確認事項

- 企業 IdP 已支援 SAML/OIDC 與 SCIM provisioning。
- 是否需要多 region landing zone（主 region + DR region）？本圖以單一 primary region 示意，跨區域備份在 ④ 表示。
- 法規/資料落地（data residency）要求可能影響 region 選擇與 Centralized Logging 設計。
- 是否需要額外引入 third-party CSPM / SIEM，抑或使用 Security Lake + existing SIEM。
