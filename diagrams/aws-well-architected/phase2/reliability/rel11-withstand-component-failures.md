## 1. 對應框架範圍

**REL11：How do you design your workload to withstand component failures?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11.html

呢個能力講點樣設計 workload 去承受 component failure：在每一層偵測故障、fail over 到健康資源、自動化復原、復原時依賴 data plane 而唔係 control plane、用 static stability 預留容量、通知團隊，並以明確 availability target 驅動架構決策。對應 REL11-BP01 至 REL11-BP07。

## 2. 圖解導讀

### ① 偵測故障
- 監控 workload 每一層，包括 customer-facing interface 以下較難察覺的 **gray failure**，例如慢回應、錯誤結果或 disk 問題。
- 用 health checks 同 synthetic probes 持續驗證服務能力，並以 **CloudWatch alarms** 偵測事件。
- 即使自動 healing 已處理故障，都要用 **SNS** 通知相關團隊，否則沒人知道反覆發生的事件同 root cause。

### ② 自動復原與資料平面
- 將負載分散到獨立資源、AZ 或 Region，並在偵測到 impairment 時自動切換到健康資源。
- Recovery 要經 **data plane** 操作，例如用預先配置的資源同已存在路徑，避免依賴 control plane API；大型故障時 control plane 往往最唔穩定。
- 自動化 healing 覆蓋所有 layer，減少對人手 runbook 的依賴。
- 建立 dependency map 同 recovery order，了解元件之間的復原先後次序。

### ③ 靜態穩定與目標
- **Static stability**：預先配置 failover 所需容量同設定，令 workload 在正常同故障狀態下行為一致，避免 bimodal behavior。
- 故障期間控制面同營運工作要保持 constant work，唔好令 retry 或 recovery 工作量隨故障數量暴增。
- 每個 workload 在設計階段定明 availability target，並以 SLO/SLA 表達，作為 multi-AZ、multi-Region 同 dependency 取捨的依據。
- 定期做 failover 同 game day 演練，並在自動 healing 反覆處理同一故障時追查同修正 root cause。

## 3. 架構設計要點

- **Static stability 優先**：容量同配置要預先準備，復原流程唔好靠即時開資源或改 DNS；代價係平時要預留 standby 容量，但故障時更可靠。
- **Data plane 取代 control plane**：control plane 在大型故障中可能降級或不可用，復原路徑應使用已配置資料同資料平面操作。
- **避免 bimodal behavior**：正常工作模式同故障模式唔應該有截然不同行為；用 constant work 同預先計算路由減少切換風險。
- **全層監控同通知**：只監控對外 endpoint 會漏掉內部灰色故障；即使自動修復都要通知，才可發現重複問題同修正 root cause。
- **Target-driven 設計**：先定 availability target，再決定 redundancy 同 dependency；唔好先建架構再期望達到某個 SLA。
- **演練驗證假設**：failover 未排練過，quota、權限、容量問題會在真正事故時才暴露。

## 4. 落地檢查表

- [ ] 每一層都有監控，包括 gray failure 同 synthetic probes。
- [ ] Failover 同自動 healing 覆蓋所有 component，並有 dependency map。
- [ ] 復原流程依賴 data plane 同預先配置容量，唔依賴 control plane。
- [ ] 自動修復的事件亦有通知同 root cause 跟進。
- [ ] 每個 workload 有明確 availability target，並定期演練 failover。
