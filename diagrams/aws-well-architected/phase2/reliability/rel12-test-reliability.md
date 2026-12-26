## 1. 對應框架範圍

**REL12：How do you test reliability?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12.html

呢個能力涵蓋可靠性測試：為已知故障情境撰寫 investigation playbook、對每個影響客戶的事故做結構化分析、以可量度目標驗證 scalability 同效能、用 chaos engineering 注入受控故障，並定期舉行 game day 演練。對應 REL12-BP01 至 REL12-BP05。

## 2. 圖解導讀

### ① 學習與應變
- 已知 failure scenario 要有 living playbook 指引 responder，並逐步將已知步驟自動化。
- 每個影響客戶的事件都要做 **blameless post-incident analysis**，找出系統性 root cause，而唔係停在第一個 trigger 或追究個人責任。
- Corrective actions 要追蹤到完成，並將 lessons 回饋到設計、runbook 同標準。

### ② 效能與擴展測試
- Scaling 同 performance 要求要寫成可量度目標，並在貼近 production 的環境測試。
- 進行 peak、spike、stress load test，找出系統在咩負載下失效；測試要有明確 pass/fail 判斷，而唔係只睇圖表。
- Workload 或架構改變後要重複測試，因為之前證明的 breaking point 會隨改動同需求增長而過時。

### ③ 混沌工程與演練
- Chaos experiment 先定義 **steady-state metrics** 同假設，再用 **fault injection** 控制方式驗證系統反應。
- 限制 blast radius，預先設 stop conditions 同 abort switch，避免受控實驗變成真正事故。
- 定期舉行 **game day**，演練 runbook 同團隊協作，並將發現回饋到設計同 runbook。
- 測試係持續實踐，唔係一次性上線 gate。

## 3. 架構設計要點

- **Blameless 分析找系統原因**：停在 first trigger 或指責個人唔會防止重演；代價係需要心理安全同紀律，但可帶來真正修正。
- **可量度目標 + production-like 環境**：喺過細環境或冇 target 下測試，結果預測唔到 production；測試環境成本要同信心平衡。
- **Chaos 要受控**：有 steady-state hypothesis、有限 blast radius、停止條件同 abort 機制，才可以安全地暴露未知 failure mode。
- **Game day 驗證人和流程**：Runbook 同協作未排練過，真正事故時會失敗；定期演練亦可以發現自動化機會。
- **持續測試**：一次測試 gate 會隨 workload 改變而過時；將可靠性測試納入 pipeline 同定期營運節奏。

## 4. 落地檢查表

- [ ] 已知故障情境有 living playbook，部分步驟已自動化。
- [ ] 每個影響客戶的事故有 blameless 分析同已追蹤完成的 corrective action。
- [ ] 有可量度效能目標同 production-like load test，並定期重測。
- [ ] Chaos experiment 有 steady-state、blast radius 限制同 stop conditions。
- [ ] 定期舉行 game day，並將發現回饋設計同 runbook。
