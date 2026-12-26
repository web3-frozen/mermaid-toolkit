## 1. 對應框架範圍

**REL06：How do you monitor workload resources?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel06.html

呢個能力涵蓋 workload 資源監控的四個階段：由每個 component 產生 telemetry、彙整成可推理的 metrics、即時處理以通知 responder 同觸發自動復原、以及儲存作長期分析；同時包括定期檢視監控範圍同 end-to-end tracing。對應 REL06-BP01 至 REL06-BP07。

## 2. 圖解導讀

### ① 產生遙測
- 每個 tier 都要發射 telemetry，包括 application metrics 同 **business-outcome metrics**，例如成功結帳數，而唔止 CPU、memory。
- 用 **OpenTelemetry SDK** 或 **CloudWatch agent** 收集 metrics；用 **X-Ray 或 ADOT** 做 end-to-end tracing，追蹤跨服務請求。
- 集中收集 **CloudWatch Logs**、**VPC Flow Logs**、**CloudTrail** 等 logs；用 **synthetic canaries** 從外部模擬 user journey，獨立偵測 endpoint 故障。
- 所有 component 都要被 trace 到，避免未 instrument 的 component 造成延遲盲點。

### ② 彙整與即時處理
- 將 logs 同 metrics 彙整到中央位置，加入 dimension 以分辨不同 service、AZ、tenant，避免 correlated failure 被平均值掩蓋。
- 為關鍵訊號定義 alarm threshold；threshold 太低會令 responder 疲勞，太高會太遲發現問題。
- **CloudWatch alarm** 經 **EventBridge** 路由：需要人手判斷的經 **SNS** 通知 responder；已知且可自動處理的經 **Lambda 或 SSM** 自動修復。
- 自動化 response 要在數秒內以一致程序處理，並保留事後通知同 root cause 調查。

### ③ 儲存與回顧
- 用 **S3 同 CloudWatch Logs** 集中保留，並以 lifecycle policy 控制 retention 同成本。
- 用 **Logs Insights 或 Athena** 分析歷史趨勢同 regression；dashboard 同時呈現 technical metrics 同 SLO。
- 定期 review monitoring scope、threshold 同 alarm routing，尤其在 launch 或重大改動之後；移除過時 alarm。

## 3. 架構設計要點

- **監控所有層同業務結果**：只睇對外 interface 或 CPU 會漏掉內部灰色故障；business metric 可以反映客戶真正感受到的影響。
- **Alarm 要 actionable**：每個 alarm 都要有明確 action、owner 同 routing；可自動修復的交給 automation，其餘才 paging 人手。
- **Dimension 換取可觀測性**：加入有用 dimension 可以定位問題，但過高 cardinality 會增加 metric 成本，要取捨。
- **Retention lifecycle**：保留太短睇唔到慢 regression，保留太長成本失控；按合規同調查需要分層儲存。
- **Tracing 無盲點**：所有 component 都要 trace，否則延遲會隱藏在未 instrument 的 gap。
- **持續校準**：threshold 同 scope 會隨 workload 改變而過時，要納入定期 review 同事故後檢討。

## 4. 落地檢查表

- [ ] 每個 tier 都有 metrics、logs 同 traces，包括 business-outcome metrics。
- [ ] 關鍵訊號有 actionable alarm，具備 owner 同清楚 routing。
- [ ] 可自動處理的 alarm 已接上自動化，並有通知機制。
- [ ] 所有 component 都納入 end-to-end tracing，冇盲點。
- [ ] Log retention policy 同監控範圍有定期檢視同更新。
