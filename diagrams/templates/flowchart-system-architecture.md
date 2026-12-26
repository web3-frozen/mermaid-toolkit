## 1. 這張圖回答什麼問題

這是一張**分層系統架構圖**，用 flowchart subgraph 把 clients、edge、application、data、platform/observability 分層，適合對工程師與管理層同時展示 end-to-end 全貌。

它補足 C4：C4 用標準詞彙，flowchart 則更自由，可以加入 telemetry、CI/CD、SIEM 等跨層關聯。

## 2. 圖解導讀

- **Clients**：Web/Mobile 使用者與 Partner API 呼叫者。
- **Edge & Security**：CDN/WAF、API Gateway、Identity Provider，負責入口防護與認證。
- **Application Services**：BFF 聚合 API、Orders/Accounts domain services、Async Workers、Event Bus。
- **Data Layer**：Primary DB、Redis Cache、Object Storage / Data Lake。
- **Platform & Observability**：Logs/Metrics/Traces、CI/CD & IaC、SIEM/CSPM。
- 實線是業務請求流（client → edge → app → data）；虛線是平台橫切關注點（telemetry、deploy、monitor）。

## 3. 設計決策與取捨

- **橫切面獨立成群組**：observability/CI/SEC 唔混入業務請求流，睇圖時可以分開理解。
- **classDef 控制顏色**：同層節點用同一顏色，評審時容易指出「呢層有咩風險」。
- **避免一團 line spaghetti**：只保留主線；太多跨層箭頭會令圖失去溝通價值。
- **實線 vs 虛線**：用線型區分同步請求與平台控制/telemetry。

## 4. 套用到你的環境

1. 把你系統的入口（CDN/WAF/API GW/IdP）先畫清楚，這是 threat model 的邊界。
2. 把 domain services 按 business capability 分組，唔好按 programming language 分組。
3. 檢查 data layer 的 ownership：邊個 service 寫邊個 store？有冇 shared DB？
4. 用顏色或註解標出 legacy / migrating / target state。
