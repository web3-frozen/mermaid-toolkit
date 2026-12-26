## 1. 對應框架範圍

**OPS03 Adopt change flow processes with quality gates**（官方問題：`OPS03: How do you adopt change flow processes with quality gates?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops03.html

此問題要求把應用程式、基礎設施、政策、治理及營運程序全部當成 code 管理，建立由 version control 到自動部署、帶 quality gate 的 change flow。涵蓋 OPS03-BP01 至 OPS03-BP05。

## 2. 圖解導讀

### ① Everything as Code
- **Git repo + branching**：application、IaC、policy、runbook 全部入版控，任何改動都可追蹤、可回滾。
- **Pull request review**：以 peer review、CODEOWNERS 建立第一個 quality gate，改動未經審閱不能合併。
- **Code quality gates**：lint、SAST、依賴弱點掃描自動執行，唔合格就阻擋 pipeline。

### ② Build & Validate
- **CI build pipeline**：CodeBuild 等工具產生可重現的 build artifact，避免「喺我部機行到」。
- **Automated tests**：unit、integration、contract test 在 pipeline 內自動跑，快速回饋品質問題。
- **Change validation**：以 IaC scan、policy as code、ephemeral environment 驗證基建及政策改動，盡早發現配置錯誤。

### ③ Release & Deployment
- **Signed immutable artifact**：image / package 有簽名及版本標籤，存於 ECR / S3，確保部署內容可追溯。
- **Automated deployment**：CodePipeline、GitHub Actions 等將同一 artifact 自動部署到 dev、staging、production，環境一致。
- **Quality gate 把關**：每個階段都要通過測試及驗證，才可以流入下一階段。

### ④ Patch & Feedback
- **Patch management**：OS、runtime、依賴的 patch 自動化，並經同一條 pipeline 驗證及部署。
- **Fast feedback**：以 pipeline 指標、DORA 指標（deployment frequency、lead time、change failure rate、MTTR）持續改善 flow，並回饋到 repo。

## 3. 架構設計要點

- **Pipeline 即產品**：CI/CD pipeline 本身都要 version control、review 及測試，唔係一次設定就唔理。
- **Quality gate 要快而準**：將最快、最平嘅檢查（lint、unit test）放最前，慢嘅 integration / security scan 放後，縮短 feedback loop。
- **Artifact 一次構建、多次部署**：同一 immutable artifact 由 dev 推到 production，避免環境漂移。
- **政策即 code**：用 IaC 及 policy as code（例如 AWS Config、SCP、OPA）把合規要求自動化，減少人手審批瓶頸。
- **Patch 走同一條路**：安全 patch 唔應該有捷徑，必須經過相同測試與部署流程。

## 4. 落地檢查表

1. 所有 workload 元件（app、IaC、policy、runbook）都在版本控制並經 PR review。
2. CI pipeline 包含 lint、SAST、依賴掃描、自動測試及 IaC 驗證。
3. Artifact 有簽名及版本，並以同一 artifact 部署所有環境。
4. Patch 流程自動化並設定 SLA，修補時間可量度。
5. 定期檢視 DORA 指標及 pipeline 失敗原因，持續改善 change flow。
