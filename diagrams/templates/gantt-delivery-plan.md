## 1. 這張圖回答什麼問題

Gantt 用日期、工期、依賴與 milestone 表達**交付計劃**，適合 program manager/架構師協調 foundation、network、security、workload onboarding 的時序。

## 2. 圖解導讀

- **Foundation**：Discovery & guardrail design（10 天）→ Organization & OU structure（5 天）→ Identity SSO + SCIM（8 天）。
- **Network & Security**：Transit network & DNS（10 天）、Central logging & security（9 天）可並行；Network firewall & egress 依賴 network hub。
- **Workloads**：Landing zone acceptance milestone 之後才開始 Wave 1（12 天），再接 Wave 2（15 天）。
- `after a1` / `after a2` 表示 finish-to-start dependency；`:milestone` 是 0 天 milestone。
- `axisFormat %m/%d` 控制時間軸格式；`dateFormat YYYY-MM-DD` 定義輸入日期格式。

## 3. 設計決策與取捨

- **Foundation 先行**：OU、identity、network、logging 未完成前唔開始 workload onboarding，避免返工。
- **部分工作可並行**：network 與 security baseline 可同時進行（前提係團隊人手足夠）。
- **Milestone 作為 quality gate**：`Landing zone acceptance` 要有明確 checklist 和 sign-off。
- **唔好把所有細節放入一張 Gantt**：超過 15–20 條 task 會難讀；按 workstream 拆圖或 link 去詳細計劃。
- **日期只是估算**：resource 與 procurement（如 Direct Connect）通常係 critical path，要另行管理。

## 4. 套用到你的環境

1. 換上你嘅團隊實際日期和 holiday calendar；考慮時區（本 repo 慣例用 Asia/Hong_Kong）。
2. 為每條 task 寫明 owner 和 deliverable。
3. 識別 critical path（通常係 network/DX、identity federation、security approval）。
4. 每週更新一次，並保留 baseline 對比 actual。
