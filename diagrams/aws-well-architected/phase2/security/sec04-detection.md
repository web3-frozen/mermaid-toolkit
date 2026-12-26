## 1. 對應框架範圍

Security Pillar — **SEC04: How do you detect and investigate security events?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec04.html

本題聚焦兩項能力：從基礎設施與應用層收集安全事件並可靠保存，以及透過 baseline、metrics、alarms 與 dashboards 將事件轉成可採取行動的訊號並支援調查。事件應變流程本身屬於 SEC10，不在本題範圍。

## 2. 圖解導讀

### ① Evidence Capture
- **AWS CloudTrail** 記錄 control-plane API 活動，需同時考慮 management events 與敏感的 data events，並涵蓋所有帳戶（SEC04-BP01）。
- **VPC Flow Logs / Route 53 Resolver DNS logs** 提供網路流量與 DNS 查詢證據，補足網路層可視性。
- **Application & Auth Logs** 由應用程式與身分層送往 CloudWatch Logs，涵蓋登入、授權失敗與業務交易事件。
- **AWS Config** 記錄資源設定與狀態變更，支援設定漂移與合規調查。

### ② Centralize & Protect
- **Sensitive Data Masking** 在日誌落地前遮罩憑證、個資等敏感欄位，避免日誌儲存成為外洩途徑。
- **Log Archive Account** 集中保存日誌，套用明確的 retention policy，並與被監控的工作負載帳戶分離。
- **KMS + S3 Object Lock** 讓 log store 具備加密與 tamper-resistant 特性，即使工作負載被入侵也無法刪除自身審計軌跡。
- **Read-Only Investigator Access** 以最小權限角色讓調查人員查詢日誌。
- **Security Lake / SIEM** 以一致格式集中查詢與關聯跨來源事件（SEC04-BP01）。

### ③ Metrics, Alarms & Response
- **GuardDuty / Security Hub** 提供 managed findings，並整合成組織統一的安全態勢視圖（SEC04-BP02）。
- **Baselines & Metrics** 先建立正常行為基準，才能讓異常活動從雜訊中浮現（SEC04-BP02）。
- **CloudWatch Alarms** 依 baseline 設定有意義的門檻，避免洪水式告警或漏報。
- **Team Dashboards** 依團隊需求呈現可快速判讀的訊號，而不是建完無人使用。
- **Alert Routing** 將告警送到有權處理的 on-call responders，並能快速回到 Security Lake / SIEM 展開調查。

## 3. 架構設計要點

- **證據完整性先於工具數量**：日誌集中到獨立 log archive 帳戶，加上 KMS、Object Lock 與保留政策，確保事後調查可用且不可被竄改。
- **成本與覆蓋率取捨**：CloudTrail data events、flow logs 與應用日誌量大，應依敏感度與風險分層設定，而非全部無差別長期保留。
- **日誌最小化敏感資料**：在收集管道即遮罩敏感值，降低 log store 的合規範圍與外洩風險。
- **以 baseline 驅動告警**：告警門檻需來自實測 baseline 與業務影響，並定期檢視誤報率與告警處置結果。
- **縮短調查時間**：統一格式與集中查詢（Security Lake / SIEM）能縮短跨帳戶、跨服務的事件關聯時間，直接支撐事件應變。

## 4. 落地檢查表

- [ ] 所有帳戶與工作負載元件都已開啟適當的 CloudTrail、網路與應用日誌，沒有明顯盲點。
- [ ] 日誌集中至獨立 log archive 帳戶，具備加密、保留政策與 tamper-resistant 控制。
- [ ] 日誌寫入前已遮罩或移除憑證、個資等敏感資料。
- [ ] 已建立正常基準、metrics、alarms 與 dashboards，並將告警路由至可採取行動的 on-call 人員。
- [ ] 調查人員可用一致格式快速查詢與關聯跨來源事件，並有定期檢視告警效用的機制。
