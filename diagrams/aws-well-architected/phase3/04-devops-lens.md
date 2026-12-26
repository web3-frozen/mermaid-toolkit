## 1. 對應 Lens 範圍

**DevOps Lens / DevOps Guidance** 講組織如何以高速度、安全地交付價值：culture、CI/CD、IaC、progressive delivery、DevSecOps、observability、continuous learning 和 internal developer platform。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/devops-guidance.html

## 2. 圖解導讀

- **① Plan & Collaborate**：work tracking、ADR、design review；trunk-based Git/PR review/CODEOWNERS；IaC repository（CDK/CloudFormation/Terraform）與 application code 一樣受版本控制。
- **② Build & Verify**：CI build + unit/integration test；DevSecOps 把 SAST、dependency/IaC scan、secret detection 放入 pipeline；artifact/image registry 存 immutable digest + SBOM。
- **③ Release & Operate**：CD pipeline 有環境 promotion gates；blue/green/canary/feature flags；runtime 在 EKS/ECS/Lambda/EC2 自動縮放；health/SLO gate 失敗時自動 rollback。
- **④ Observe & Learn**：logs/metrics/traces/SLO；post-incident review；改善 backlog；internal developer platform 提供 golden paths 和 self-service，令團隊可以安全快速交付。

## 3. 架構設計要點

- **You build it, you run it**：交付團隊同時負責 on-call 和可靠性；架構要提供清晰 ownership 和 observability。
- **Small, frequent, reversible changes**：trunk-based development、feature flag、canary；避免長時間 branch 和大 release。
- **Pipeline as product**：CI/CD 和 platform 要量測 lead time、change failure rate、MTTR；持續改善 developer experience。
- **Policy as code**：guardrails 用 IaC policy/SCP/Config/CI checks 自動執行，而唔係靠人手 checklist。
- **DevSecOps shift left**：security 和 compliance 檢查放入 PR/CI，並保留 runtime 偵測。

## 4. 落地檢查表

1. 所有 application 和 infrastructure change 都經 Git + PR + CI/CD。
2. Pipeline 有自動 test、security scan、artifact signing、progressive delivery、rollback。
3. 有 SLO、dashboard、alert、post-incident review 和改善追蹤。
4. 有 golden path/template 和 self-service platform；team ownership 清晰。
5. 定期量測 DORA metrics（deployment frequency、lead time、change failure rate、MTTR）並改善。
