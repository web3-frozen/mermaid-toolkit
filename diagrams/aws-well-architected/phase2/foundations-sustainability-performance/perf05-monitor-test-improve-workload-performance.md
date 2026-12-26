## 1. 對應框架範圍

**PERF05: How do you monitor, test, and improve workload performance over time?**（Monitor, test, and improve workload performance）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/perf05.html

本題涵蓋效能生命週期：instrument 關鍵路徑、以 representative 條件測試完整 workload、自動化低風險 remediation、跟進服務更新，以及定期檢視 metrics、alarms、SLOs 同 baseline（PERF05-BP01 至 BP05）。

## 2. 圖解導讀

### Instrument Performance-Critical Paths
- **Critical path tracing**：針對影響客戶體驗嘅路徑收集 correlated metrics、logs、traces，至可以將慢 request 歸因到具體 component。
- **CloudWatch and X-Ray**：用托管服務集中檢視延遲、錯誤、throughput，並建立 customer-facing latency 視圖。

### Test Against Defined KPIs
- **Load and stress tests**：覆蓋正常、peak 同 beyond-peak 情境，測試完整 workload 而唔係單一 component。
- **Synthetic canaries**：用 CloudWatch Synthetics 等持續探測關鍵流程，將結果同之前 baseline 比較，及早發現退化。

### Automate Guarded Remediation
- **Alert classification**：唔好每個 alert 都直接找人，亦唔好全部交給自動化；先分類同收集 evidence。
- **Deterministic automation**：對已知、低風險情況用自動化（例如擴容、重啟、流量轉移），要有 approval、rollback 同 verification。
- **Owner validates high-impact changes**：高影響 remediation、更新採用同 monitoring 變更仍然由 workload owner 決定。

### Update and Periodic Review
- **Lifecycle and provider notices**：建立 workload inventory，將 provider announcements、帳戶生命週期事件分派到 owner 處理。
- **Adopt updates after testing**：新版本／新 instance 要先有 evidence 同效能測試支持才採用。
- **Regular review of metrics**：定期同重大事故後檢視 metrics、alarms、dashboards、SLOs、baselines 同 thresholds。

## 3. 架構設計要點

- **Instrument 要有針對性**：預設 resource counters 唔足以解釋客戶延遲；要 instrument 真正影響 KPI 嘅路徑。
- **測試環境要代表生產**：隔離 component 測試或只測到預期 peak 會隱藏 scaling limit 同長時間退化。
- **自動化要 guardrailed**：低風險、可預測動作才自動執行；要有 rollback、verification 同 audit，並保留人手決策點。
- **更新採用要 evidence-based**：唔好盲目跟最新版本，亦唔好長期唔更新；用 inventory、triage、測試證據決定。
- **Review cadence 制度化**：metrics 同 SLO 要定期檢視，並在重大 incident 或 workload 變更後重新校準。

## 4. 落地檢查表

- [ ] 性能關鍵路徑有 correlated metrics、logs、traces，並可歸因到 component。
- [ ] 有 representative load test 同 synthetic canary，覆蓋正常至 beyond-peak。
- [ ] 低風險 remediation 已自動化，具 approval、rollback 同 verification 控制。
- [ ] 服務更新同 lifecycle notices 有 owner 同 triage 流程，採用前有測試證據。
- [ ] Metrics、alarms、SLOs 同 baselines 有定期檢視同事故後檢視紀錄。
