## 1. 對應框架範圍

**OPS07 Learn and evolve from events**（官方問題：`OPS07: How do you learn and evolve from events?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07.html

此問題要求由事故及日常營運中學習，持續改善 workload 及營運程序：對每個影響客戶的事件做 blameless post-incident analysis、追蹤改善項目，並做好知識管理。涵蓋 OPS07-BP01 至 OPS07-BP03。

## 2. 圖解導讀

### ① Event & Evidence
- **Customer-impacting event**：所有影響客戶的事件都要進入事後分析流程，唔只係最嚴重的事故。
- **Evidence & timeline**：整理 log、metric、部署記錄、操作時間線，作為分析基礎。
- **Ops metrics & trends**：除了單一事件，亦要分析營運指標趨勢，找出內部指標都未反映的部分失效。

### ② Blameless Post-Incident Analysis
- **Blameless review**：以不責備個人為原則，聚焦系統及流程的多個 contributing factors，而唔係追求單一 root cause。
- **Shared across teams**：分析結果跨團隊分享，令其他團隊都能受惠。
- **Corrective actions**：每個改善行動有指定 owner 及期限，並追蹤至完成。

### ③ Prioritize & Implement
- **Prioritize by cost · risk · CX**：以一致標準（成本、風險、客戶體驗）分類及排序改善機會。
- **Improvement backlog**：改善項目可以是 runbook、程式、架構或流程修改，全部放入 backlog 管理。
- **Verify outcome**：實施後量度結果，確認改善真正有效，並回饋到營運指標。

### ④ Knowledge Management
- **Searchable knowledge base**：把學到的東西存入可搜尋的知識庫，有清晰 owner 及 review cadence，避免只存在個人記憶。
- **Share lessons**：透過 training、playbook 更新把經驗傳播；如果文件與實際做法有出入，應把文件當成 defect 修正。
- **Closed loop**：知識與改善項目回流到事後分析及日常程序，形成持續演化循環。

## 3. 架構設計要點

- **Blameless 文化要靠制度支撐**：用標準化 post-incident template 要求列多個 contributing factors 及對應改善，避免變成「人為錯誤」一句總結。
- **改善要有 ownership 及追蹤**：把 corrective actions 放入工作追蹤系統，與一般 feature backlog 一齊排優先次序，並定期檢視逾期項目。
- **知識庫要版本化及有 review cadence**：文件與 runbook 同步更新，過時內容要標示或歸檔，否則會誤導 on-call。
- **跨團隊分享**：定期做跨團隊 retrospective 及 trend analysis，令改善不只停留在出事團隊。
- **量度改善成效**：將改善項目連到營運指標（例如同類事故再發率、MTTR），以數據驗證投資回報。

## 4. 落地檢查表

1. 所有影響客戶的事件都有 blameless post-incident analysis 記錄。
2. 每次分析產生的 corrective actions 有 owner、期限，並在追蹤系統中完成。
3. 有可搜尋的知識庫，內容有 owner 及定期 review。
4. 改善機會按成本、風險、客戶體驗排序，並定期檢視成效。
5. 用 Well-Architected Tool OPS07 逐條 BP 檢查並記錄風險。
