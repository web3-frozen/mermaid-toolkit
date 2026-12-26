## 1. 對應框架範圍

**COST10 Automate operations**（官方問題：`COST10: How do you automate operations to optimize cost?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost10.html

此問題要求把重複的營運工作自動化（provisioning、configuration、patching、monitoring、cleanup），減少人手錯誤及營運成本；同時把自動化視為投資，並以 generative AI 協助成本分析及效率提升。涵蓋 COST10-BP01 至 COST10-BP02。

## 2. 圖解導讀

### ① Choose Automation Candidates
- **Frequent · long-running · error-prone manual tasks**：優先自動化重複、耗時或人手容易出錯的工作。
- **Automation investment**：自動化本身需要開發、測試及維護時間，要比較人手成本與建置成本。
- **Leave low-value tasks alone**：低價值、極少發生的工作唔值得投入自動化，避免過度工程。

### ② Automate Routine Ops
- **Provisioning & configuration**：以 IaC 及 AWS CloudFormation 自動化資源建立與配置，確保一致及可重現。
- **Patching & monitoring**：用 AWS Systems Manager 等自動化修補及監控，減少營運人手。
- **Resource cleanup**：以排程自動化清理閒置或到期資源，令成本控制變成常規。

### ③ Reliable Automation
- **Version-controlled automation code**：自動化程式碼納入版控，可 review、追溯及回滾。
- **Tested & documented**：自動化有測試及文件，確保環境變更後仍然可靠。
- **Guardrails & rollback**：設定安全範圍、權限及回滾機制，避免自動化失控。
- **Scheduled cost tracking**：定期自動執行成本追蹤及報告，令成本可視性唔再靠人手按需要做。

### ④ AI-Assisted Efficiency
- **Natural-language cost analysis**：以 generative AI 工具查詢支出、識別優化機會，加快分析速度。
- **Human reviews decisions**：AI 產生的建議及決定必須經人手審核後才執行，確保準確及合規。

## 3. 架構設計要點

- **先量度再自動化**：為手動任務記錄頻率、耗時及錯誤率，按最高成本或最高錯誤率先自動化。
- **自動化即程式碼**：所有自動化（IaC、SSM documents、Lambda、排程）都要版控、測試及 code review。
- **安全護欄不可少**：自動清理及修補要設範圍限制、dry-run、通知及回滾，避免誤刪或中斷生產。
- **GenAI 作為輔助而非決策者**：用 AI 加速成本查詢及機會識別，但財務及架構決定仍由人負責並記錄。
- **用於提升成本可視性**：把定期成本追蹤及報告自動化，讓團隊持續掌握支出而唔係事後補救。

## 4. 落地檢查表

1. 已盤點手動營運任務，並按頻率、耗時及錯誤率排定自動化優先次序。
2. Provisioning、patching、monitoring 及 cleanup 已自動化，並有安全護欄及回滾。
3. 自動化程式碼有版本控制、測試及文件。
4. 若使用 GenAI 協助成本分析，已設有人手審核流程。
5. 用 Well-Architected Tool COST10 逐條 BP 檢查並記錄風險。
