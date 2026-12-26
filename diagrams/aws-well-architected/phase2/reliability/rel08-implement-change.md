## 1. 對應框架範圍

**REL08：How do you implement change?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08.html

呢個能力講點樣安全實施變更：將標準操作寫成版本控制 runbook、在部署流程加入 functional 同 resilience 測試閘門、用 immutable infrastructure 取代原地修改，並以自動化部署、patching 同已測試 rollback 控制風險。對應 REL08-BP01 至 REL08-BP05。

## 2. 圖解導讀

### ① 標準化與不可變
- Deployment 等標準活動要有 version-controlled runbook，包含 validation checkpoints 同已測試 rollback 步驟。
- 用 **Infrastructure as Code** 部署 immutable infrastructure：每次變更建立新資源取代舊資源，而唔係登入 production 原地修改。
- 變更要經 review 同 approval gate，並以 versioned build artifact 部署，確保環境同版本可追溯。

### ② 測試閘門
- **Functional tests** 在 deployment pipeline 自動執行，失敗就停止 release，唔會帶問題到 production。
- **Resilience tests** 以 fault injection 驗證故障情境同復原能力，由 pre-production 逐步擴展到 production 的控制實驗。
- 測試環境要貼近 production；否則測試通過都唔代表 production 行為。
- 測試失敗唔應該因為 deadline 壓力而被繞過。

### ③ 部署與回滾
- 用自動化 pipeline 執行部署，配合 staggered canary 或 blue-green rollout 限制 blast radius。
- 每次變更要留 bake time，唔好連續堆疊未驗證改動，否則事故時難以隔離原因。
- Post-change verification 自動檢查關鍵指標；異常時觸發已測試的 automatic rollback。
- Patching 亦要自動化同分批執行，並用 drift detection 確保 runtime 配置符合定義狀態。

## 3. 架構設計要點

- **Rollback 要真係跑過**：文件寫了 rollback 但從未測試，事故時通常會失敗；rollback 程序應納入 pipeline 同演練。
- **測試作為 release gate**：functional test 保護正確性，resilience test 保護故障行為；代價係 pipeline 時間增加，但換來可控風險。
- **Immutable infrastructure**：取代原地 patch 可以消除 configuration drift，並令重建可重複；代價係資源替換時間同 AMI 建置流程。
- **Staggered rollout 同 bake time**：逐步放量可以限制影響範圍，亦提供觀察窗口；唔好一次過全量部署。
- **自動化 patch 同 drift detection**：持續維持安全同配置一致，唔好依賴人手定期登入處理。

## 4. 落地檢查表

- [ ] 部署同 patching 有版本控制 runbook，並包含已測試 rollback。
- [ ] Pipeline 自動執行 functional tests，失敗會阻止 release。
- [ ] Resilience 測試以 fault injection 驗證，並逐步擴展到 production。
- [ ] 所有變更經 immutable infrastructure 同自動化 pipeline 部署。
- [ ] Production rollout 有 canary/blue-green、bake time 同自動回滾。
