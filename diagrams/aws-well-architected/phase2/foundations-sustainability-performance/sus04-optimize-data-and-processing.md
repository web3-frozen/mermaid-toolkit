## 1. 對應框架範圍

**SUS04: How do you manage data and processing to minimize resource use?**（Optimize data and processing）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/sus04.html

本題界定以資料生命週期減少不必要儲存、按 access pattern 選擇 file format／compression，以及設計「恰到好處」嘅 distributed system 同處理流程以降低資源消耗（SUS04-BP01 至 BP03）。

## 2. 圖解導讀

### Eliminate Unnecessary Data
- **Dataset owner and purpose**：每個 dataset 有 owner、現行業務用途同明確 retention period，唔好無限期保存。
- **Lifecycle policies**：用 S3 Lifecycle、儲存分層（hot → warm → archive）同到期刪除規則，自動化資料生命週期。
- **Automated purges**：一次過清理唔夠，要用自動化 policy 防止冗餘、過時、dark data 再次累積（連 replication 同 backup 都計）。

### Format, Compression, Implementation
- **Format matches access pattern**：transactional、analytical、archival 用唔同格式；分析型資料用 columnar 格式（例如 Parquet、ORC）避免掃描整行無用欄位。
- **Compression matches temperature**：冷資料用壓縮率高嘅算法，熱資料用解壓快嘅算法，平衡儲存、傳輸同 CPU。

### Efficient Processing
- **Efficient algorithms and libraries**：選擇合適演算法／library，只處理回答問題所需嘅資料量。
- **Filter and project early**：喺讀取階段就 filter、project，避免 full scan 同搬運大量無用資料。

### Appropriate Distributed Design
- **Only as distributed as needed**：分散式架構帶嚟 network calls、serialization、coordination 成本；簡單或低流量 workload 唔好過度分散。
- **Compute near data**：將運算放近資料（例如喺 Region／AZ 內處理），減少 cross-AZ、cross-Region 流量。
- **Asynchronous patterns**：用非同步取代同步等待，避免元件長期 idle 等回應而佔住資源。

## 3. 架構設計要點

- **Retention 要有業務理由**：按 business value 同法規要求訂 retention，而唔係靠習慣；用 lifecycle policy 自動執行。
- **Format 同 compression 要按 access pattern 權衡**：columnar + 合適壓縮可大幅減少掃描同儲存，但要考慮寫入模式同工具相容性。
- **運算跟資料走**：將 processing 放近 dataset（同一 Region、同一 AZ 內），避免先搬大量資料去中央處理器。
- **避免過度分散式設計**：分散式帶嚟 coordination 同網絡開銷；先問單機／簡單架構能否滿足需求。
- **非同步減等待**：同步呼叫鏈會令資源閒置等待，改用 queue／event 驅動可提升整體利用率。

## 4. 落地檢查表

- [ ] 每個 dataset 有 owner、用途同 retention period，並有自動 lifecycle policy。
- [ ] 已清除冗餘／過時資料，並有自動化 purge 防止再累積。
- [ ] 分析型資料使用合適 columnar 格式同壓縮，並有處理效率量測。
- [ ] 查詢／處理只讀取必要資料（filter、projection、partition pruning）。
- [ ] 分散式設計有檢視：運算放近資料、減少 cross-AZ／Region 流量、偏好非同步模式。
