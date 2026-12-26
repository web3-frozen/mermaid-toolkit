## 1. 對應 Lens 範圍

**Mergers and Acquisitions Lens** 聚焦併購/整合：Day 1 discovery、identity/network/security integration、data & application integration、operating model、synergy tracking 和 divestiture/分離準備。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/mergers-and-acquisitions-lens/

## 2. 圖解導讀

- **① Day 1 Discovery & Triage**：盤點雙方 cloud/on-prem accounts、apps、data、contracts；評估 dependency/security/compliance risk；定 target operating model（OU/account/tag）；先做 no-regret quick wins（MFA、logging、guardrails）。
- **② Identity, Network & Security Integration**：IdP federation/SSO/SCIM；network merger（TGW/VPC peering/DX/DNS namespace）；security baseline（Control Tower/GuardDuty/Security Hub/SCP/RCP/Config）；landing zone/OU alignment/account vending。
- **③ Data & Application Integration**：DMS/DataSync/S3 data migration/consolidation；EventBridge/API Gateway/MQ integration；master data/identity sync（CDC/reconciliation）；application rationalization（retain/migrate/retire）。
- **④ Governance, Synergy & Separation**：cost/contract/tag/CUR/license consolidation；compliance/audit evidence/DLP/retention；synergy tracking KPIs；divestiture readiness（data separation/account boundaries）。

## 3. 架構設計要點

- **Day 1 就要有 security baseline**：唔好等整合完成才補 MFA/logging/guardrails；先減低收購帶來的 security blind spots。
- **Identity 係整合樞紐**：IdP federation、SSO、SCIM、group mapping 要早規劃；application onboarding 用 standardized pattern。
- **Network 用 hub-and-spoke/segment 合併**：避免直接 flat merge；用 TGW、private endpoints、DNS resolver、防火牆檢查 cross-company traffic。
- **Data integration 按 sensitivity**：先 catalog/data classification，再決定 migrate/consolidate/federate；避免把 PII/regulated data 未經批准流入另一組織 region。
- **Divestiture 也屬設計範圍**：account/tag/data boundary 要保留可切割性，避免未來分拆時要重建。

## 4. 落地檢查表

1. Day 1 inventory、risk register、operating model 和 quick-win plan 已建立。
2. SSO/SCIM/IdP trust、network integration、central logging/security baseline 已完成。
3. 每個 app/data domain 有 integration 決策（migrate/retain/retire/federate）和 owner。
4. 有 cost/license consolidation、compliance evidence、synergy KPI tracking。
5. 有 divestiture/carve-out runbook 和 data/account boundary 設計。
