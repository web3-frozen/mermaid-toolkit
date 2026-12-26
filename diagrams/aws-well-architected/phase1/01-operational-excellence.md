## 1. 對應框架範圍

Operational Excellence pillar 對應 **7 個問題（OPS01–OPS07）**：觀察、insights、change flow quality gates、deployment risk、production supportability、event response、learn and evolve。  
官方入口：https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html

## 2. 圖解導讀

### ① Change Flow with Quality Gates
- **Source Control + PR review**：所有改動（application、IaC、policy、runbook）都經 version control 和 review。
- **CI Pipeline**：unit test、SAST、依賴/IaC scan；quality gate 唔過就唔可以出 artifact。
- **Artifact Repository**：版本化、簽名 image/package，確保部署可追溯。
- **Progressive Delivery**：canary、blue/green、feature flag，逐步放大 impact。
- **Automated Rollback**：health gate 失敗時自動回滾，減少 MTTR。

### ② Observe from Multiple Perspectives
- 收集 **application、user、dependency telemetry**：metrics、logs、traces。
- 用 CloudWatch / OpenTelemetry / X-Ray 集中，並以 SLO、KPI、dashboard 將 raw data 變成可執行 insight。
- 對應 OPS01–OPS02：避免只有 CPU/memory 而冇 user experience 或依賴延遲視角。

### ③ Event & Incident Response
- Actionable alerts 要有 runbook link、owner、severity；避免 alert fatigue。
- EventBridge / automation 處理已知可自動修復事件（例如重啟 unhealthy task、隔離資源）。
- 嚴重事件走 incident command、escalation path、communication plan。
- Runbook/playbook 要定期演練和更新。

### ④ Learn & Evolve
- Post-incident analysis（blameless）找出 root cause 和 systemic improvement。
- 將改善寫入 knowledge base、backlog、ADR，並回頭更新 pipeline/observability。
- 形成 closed loop：operate → learn → improve → deploy。

## 3. 設計決策與取捨

- **Everything as code**：runbook、dashboard、alarm、policy 都用 code 管理，才可以 review、版本化和自動化。
- **Deployment risk 與 velocity 平衡**：用 canary/feature flag 換取快速交付，而唔係每次 big-bang release。
- **Alert quality over quantity**：每個 alert 都要 actionable；否則團隊會忽略真正 incident。
- **Post-incident 要 track 到完成**：改善項目要有 owner、期限、驗收，否則重複事故。

## 4. 落地檢查表

1. 所有 workload 有 CI/CD pipeline，包含 test、scan、artifact signing 和 rollback 策略。
2. 每個 production workload 有 SLO、dashboard、structured logs、traces。
3. 每個 alarm 有 runbook、owner、escalation path，並定期 game day 演練。
4. 每次 Sev1/Sev2 incident 有 post-incident review 和 tracked improvement items。
5. 用 Well-Architected Tool OPS01–OPS07 逐題檢查並記錄風險。
