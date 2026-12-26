## 1. 對應範圍

此圖對應 **AWS Well-Architected Framework（2026-11-16 版本）** 的整體結構：

- **Cloud Foundations**：組織層面的七個基礎領域（FND01–FND07）。
- **Workload Pillars**：Operational Excellence、Security、Reliability、Performance Efficiency、Cost Optimization、Sustainability（各自包含 question 與 best practices）。
- **Lenses**：針對特定技術或行業的延伸 lens。
- **Review mechanisms**：Well-Architected Tool / review、ADR、improvement plan，以及以 IaC/policy automation 將建議變成可執行 guardrail。

> 官方來源：https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html

## 2. 圖解導讀

- **① Cloud Foundations**：跨工作負載共用基礎，包括 multi-account、identity、central observability、resource inventory、security/compliance、cloud financial management、networking。佢哋唔係單一 workload 的設計，而係成個 organization 的 platform baseline。
- **② Workload Pillars**：每個 workload 用六大 pillar 的 question 去檢視 trade-offs。
- **③ Lenses**：將通用 pillar 建議延伸至特定 domain（例如 serverless、ML、GenAI、FSI、SaaS、SAP、IoT 等）。
- **④ Review & Prioritisation**：用 Well-Architected Tool/review 找出 high-risk items，寫成 ADR 與優先順序改善計劃。
- **⑤ Mechanisms**：將改善項目自動化（IaC、SCP/RCP、Config Rules、CI policy gates），再透過 operations feedback 同 evolutionary architecture 持續迭代，而不是一次性的審計。

## 3. 設計決策與取捨

- **先 Foundation 後 Workload**：多帳戶、identity、central logging、network 未做好就做 workload，之後會大量返工。
- **Review 不是 audit**：Well-Architected review 的目的是找出風險和 knowledge sharing；唔好變成純合規審查，否則團隊會隱藏問題。
- **自動化 guardrail 取代人手檢查**：將重複的規則寫成 IaC/policy，保留人手 review 給風險取捨和架構例外。
- **Lenses 按需選用**：唔需要每個 workload 都跑全部 lenses；按 workload 類型/行業選擇，但核心 Framework 一定先做。

## 4. 落地檢查表

1. 建立管理帳戶、OU 結構、帳單/安全/營運 ownership。
2. 部署 SSO/IdP、SCP/RCP baseline、central trail/logging、network hub。
3. 用 Well-Architected Tool 對每個 workload 做 review，記錄 high-risk items。
4. 每個改善項目要有 owner、due date、ADR/issue link，並盡量以 IaC/policy 固化。
5. 定期（例如每季或重大變更後）重新 review，比較風險趨勢。
