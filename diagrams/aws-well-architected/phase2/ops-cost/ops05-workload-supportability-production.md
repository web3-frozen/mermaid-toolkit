## 1. 對應框架範圍

**OPS05 Establish workload supportability for production**（官方問題：`OPS05: How do you establish workload supportability for production?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05.html

此問題要求評估 workload、流程、程序及人員是否具備上 production 的營運支援能力：建立並測試 runbook、playbook、support plan，並以一致流程評估 operational readiness。涵蓋 OPS05-BP01 至 OPS05-BP05。

## 2. 圖解導讀

### ① Runbooks & Playbooks
- **Version-controlled runbooks**：日常及高風險程序寫成版控 runbook，列明預期結果、所需工具及權限、錯誤處理及升級路徑。
- **Tested playbooks**：playbook 由症狀出發，引導調查至可能成因，再連結到負責修復的 runbook。
- **Game days / dry runs**：定期演練，確保文件在真實壓力下仍然可用，而唔係只係寫好放喺度。

### ② Support Plans
- **Owners & on-call rota**：每個 production workload 有明確 owner 及 on-call 安排。
- **Escalation path + severity**：定義嚴重程度分類及升級路徑，出事時唔需要臨場搵人。
- **Support plan**：列明回應目標、溝通方式、 stakeholder 通知安排。
- **Access to logs · dashboards · tools**：on-call 人員有預先批准的存取權及工具，唔使事故時才申請權限。

### ③ Operational Readiness
- **Readiness checklist**：以手動或自動 checklist 一致地判斷 workload 或變更是否適合上線。
- **Architecture & ops review**：上線前檢視架構、監控、備份、安全及成本控制。
- **Open risks + mitigation plans**：未解決風險要記錄、有 mitigation 及 owner，唔可以默認忽略。

### ④ Go-Live & Change
- **Go/no-go decision / Change management flow**：正式上線經 go/no-go 決定，之後所有變更走受控 change management 流程。
- **Post-launch verification**：上線後驗證健康狀況，並把結果回饋更新 runbook 及 playbook。

## 3. 架構設計要點

- **Runbook as code**：runbook 與 playbook 放在版本控制，與服務一同 review 及更新，避免文件過時。
- **Readiness 自動化**：把可自動檢查的項目（監控齊唔齊、備份有冇測試、IAM 是否最小權限）做成 pipeline gate，減少人手 checklist 漏項。
- **Support plan 要同 business impact 對齊**：按 workload 的業務重要性設定 on-call、severity 及回應目標，資源投放更有依據。
- **演練勝過文件**：定期 game day 及 dry run 驗證 runbook 有效性，並把發現更新回文件。
- **權限預先準備**：以 break-glass 流程及預先授權角色，確保事故時 canary 存取唔會卡住。

## 4. 落地檢查表

1. 所有 production workload 有版本控制且已演練的 runbook 及 playbook。
2. 每個 workload 有 owner、on-call rota、severity 定義及升級路徑。
3. 上線前完成 readiness checklist 及架構 / 營運審查，未解決風險有 mitigation。
4. 有正式 go/no-go 及 change management 流程，上線後有 verification。
5. 用 Well-Architected Tool OPS05 逐條 BP 檢查並記錄風險。
