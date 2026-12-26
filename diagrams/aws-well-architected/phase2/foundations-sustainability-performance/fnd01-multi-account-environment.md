## 1. 對應框架範圍

**FND01: How do you structure and govern multiple accounts across teams and environments?**（Multi-account environment）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd01.html

本題界定點樣用 AWS Organizations、OU 同 accounts 建立安全、可治理嘅多帳戶基礎，涵蓋 management account 用途、billing/security/operations 擁有權、環境邊界，以及 experimental 同 temporary 環境嘅處理策略（FND01-BP01 至 BP04）。

## 2. 圖解導讀

### Management Account - Governance Only
- **AWS Organizations**：喺 root 同 OU 層套用 SCPs（Service Control Policies）同 RIs，權限同控制由父層繼承到所有子帳戶。
- **Control Tower**：建立 landing zone，統一部署 detective 同 preventive controls，避免每個新帳戶要人手設定。
- **IAM Identity Center**：用 permission sets 管理 workforce 存取，將環境差異反映喺 permission set 而唔係逐個帳戶開 IAM user。

### OU Structure by Security and Lifecycle Boundary
- **Security OU**：集中 log archive 同 security tooling 帳戶，隔離安全團隊嘅高權限工具。
- **Infrastructure OU**：放共享網絡、DNS、identity 等 foundation 服務。
- **Workloads OU**：再細分 prod 與 non-prod，依風險同生命週期分開，而唔係跟組織圖分。
- **Sandbox OU**：俾團隊安全咁試新服務或做破壞性測試，唔會影響 production 或組織結構。

### Delegated Administration and Account Vending
- **Delegated member admins**：將 GuardDuty、Security Hub、AWS Config 等管理權由 management account 委派去合適嘅 member account。
- **Account Factory**：用自動化（Control Tower Account Factory / 自建 pipeline）建立新帳戶，一落地就有齊 logging、identity、network 同 cost baseline。

### Ownership and Environment Guardrails
- **Enforced tags**：用 tag policies / SCP 強制標籤記錄 owner role、cost center、environment，唔靠人手約定。
- **Progressive access tightening**：sandbox → staging → prod 逐步收緊 permission sets，並確保各環境控制一致，避免「下層過到、prod 過唔到」。

## 3. 架構設計要點

- **Management account 只做治理**：唔好跑任何 workload；billing 同日常工程分開，縮細錯誤或誤存取嘅影響半徑。
- **Account 係最強隔離邊界**：按 security、operational、lifecycle 需要分 OU；prod / non-prod / sandbox 分帳戶，而唔係靠 VPC 或 tag 隔離。
- **自動化 vending + 繼承式 guardrails**：新帳戶由 Account Factory 建立，控制由 OU 繼承，唔好靠 runbook 補設定。
- **委派管理**：服務支援就將 administrative capability 委派到 member account，減少 management account 嘅長期高權限使用。
- **Owner 寫角色唔寫人名**：billing、security、operations contacts 同 tags 用團隊／role，避免人員離職後通知無人接收。
- **一致性優先於環境差異**：控制要跨生命週期環境一致，令 lower environment 通過嘅改動唔會喺 prod 因控制不同而失敗。

## 4. 落地檢查表

- [ ] Management account 冇任何 production workload，root 存取已鎖定並有 alternate contacts。
- [ ] OU 結構按 security 同 lifecycle 邊界設計，prod、non-prod、sandbox 分開。
- [ ] 新帳戶只經 Account Factory 自動建立，預設帶齊 logging、identity、network、cost baseline。
- [ ] Tag policy 強制 owner/cost center/env 標籤，並有定期合規檢查。
- [ ] 主要 AWS 服務嘅 admin 權限已委派到 member account，management account 只保留治理用途。
