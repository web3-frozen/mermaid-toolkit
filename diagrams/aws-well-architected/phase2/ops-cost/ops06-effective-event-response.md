## 1. 對應框架範圍

**OPS06 Create an effective event response**（官方問題：`OPS06: How do you create an effective event response?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops06.html

此問題要求預先準備計劃內及計劃外事件（例如推廣、部署、故障測試、流量急升、元件故障）的回應方式，確保 alert、自動化、升級路徑及證據收集有效。涵蓋 OPS06-BP01 至 OPS06-BP03。

## 2. 圖解導讀

### ① Detect & Alert
- **CloudWatch · EventBridge**：集中收集 metric、log 及 event，作為偵測及自動化的訊號來源。
- **Actionable alert**：每個 alert 都要有清楚 owner、severity、對應 runbook 連結及業務影響，唔係純粹通知「有嘢發生」。
- **Alert hygiene**：透過 dedupe、suppress、threshold tuning 減少重複及低價值警報，避免 alert fatigue。

### ② Route & Escalate
- **Triage by business impact**：按業務影響分流，決定係自動修復、人手處理定係升級。
- **Escalation path**：每個 alert 都指定負責的角色或團隊，並定義升級條件及聯絡順序。
- **Communication plan**：事先規劃 stakeholder 通知、對內對外狀態更新及事後溝通。

### ③ Respond & Recover
- **Runbook / playbook**：已知事件按 runbook 處理，調查由 playbook 引導，確保回應一致。
- **Automated remediation**：以 EventBridge、SSM Automation、Lambda 等自動處理已知可修復事件（例如重啟 unhealthy task、隔離資源）。
- **Replace failed component**：優先以 known-good 版本替換故障元件以縮短 recovery time，之後才慢慢分析壞掉的資源。
- **Capture evidence**：自動記錄 timeline、log、metric 及操作，供事後 root cause analysis 使用。

### ④ Close the Loop
- **Post-incident analysis input / Prevent recurrence**：把證據交給事後分析，並把預防措施變成有 owner、有期限的 tracked action。

## 3. 架構設計要點

- **Symptom-based alerting**：以用戶感受到的症狀（SLO burn、錯誤率）為 alert 主軸，減少原因型雜訊。
- **自動化先於人手**：重複而低風險的修復（重啟、擴容、隔離）自動化；高風險操作保留人手批准及記錄。
- **替換而非原地修復**：以 immutable infrastructure 及 known-good artifact 替換故障元件，縮短 MTTR 並保留現場證據。
- **升級路徑要與 on-call 系統整合**：將 ownership、escalation 寫入 alert routing（例如事件管理平台），避免口耳相傳。
- **證據收集自動化**：事件開始即自動 snapshot 相關 log、metric、配置，減少事後重建真相的成本。

## 4. 落地檢查表

1. 每個 production alert 有 owner、severity、runbook 連結及業務影響說明。
2. 已定義並演練升級路徑及溝通計劃。
3. 重複性已知事件有自動化回應，並有安全防護及記錄。
4. 事件期間會自動收集 timeline、log、metric 及操作證據。
5. 用 Well-Architected Tool OPS06 逐條 BP 檢查並記錄風險。
