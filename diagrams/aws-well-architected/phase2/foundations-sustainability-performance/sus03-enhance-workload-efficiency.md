## 1. 對應框架範圍

**SUS03: How do you improve the resource efficiency of your workload?**（Enhance workload efficiency）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/sus03.html

本題界定如何提升 workload 嘅資源使用效率：持續量測同 right-size、壓平 demand peak、選擇最合適而唔係最複雜嘅運算方法，以及使用 purpose-built、節能嘅硬件（SUS03-BP01 至 BP04）。

## 2. 圖解導讀

### Measure and Right-Size Resource Usage
- **Continuous efficiency metrics**：持續量測 compute、storage、networking 嘅使用效率，唔好只睇單一維度。
- **Baseline validation**：每次優化都要同 baseline 比較，確認真係有改善而唔係將問題轉移。
- **Right-size and decommission**：按實際需求調整容量，並正式停用同清除冇用資源。

### Flatten Demand Peaks
- **Buffering and queues**：用 queue／buffer 吸收突發流量，令後端唔使為瞬間 peak 長期準備大量容量。
- **Batching and throttling**：合併請求、平滑流量，避免 fleet 大幅上落。
- **Smaller steadier fleet**：較細但穩定高利用率嘅 fleet，比長期 idle 等 peak 嘅 fleet 更有效利用資源。

### Efficient Computational Approach and Hardware
- **Simplest sufficient approach**：按問題複雜度選方法；唔好所有問題都用大型 AI/ML model，簡單規則或較細 model 可能已足夠。
- **Purpose-built efficient hardware**：軟件棧支援就用更節能嘅處理器或加速器（例如 AWS Graviton、Inferentia）。
- **Match service to component**：按 component 嘅 compute／memory／network 比例選合適 service，唔好一律用通用選項。

### Continuous Improvement
- **Re-baseline as demand changes**：優化唔係一次性 project；需求同功能變化會侵蝕 gains，要持續 re-baseline 同重做 right-sizing。

## 3. 架構設計要點

- **效率要覆蓋三個維度**：只優化 compute 會漏咗 storage 同 networking 嘅浪費；用 holistic 指標量度。
- **壓平 peaks 同時保持用戶體驗**：buffering／batching 會增加少少延遲或處理時間，要同 SLO 一齊權衡，並用非同步設計減少用戶等待。
- **避免過度工程**：分散式、大型 ML、多層架構都會增加資源消耗；先問最簡單可行方案係咩。
- **硬件同軟件要配合**：Graviton 等節能硬件要驗證相容性同效能，並確保軟件棧支援。
- **優化係持續循環**：將 efficiency review 納入常規營運，量測 → 驗證 → 調整 → 再量測。

## 4. 落地檢查表

- [ ] 有持續量測 compute、storage、networking 效率嘅指標同 baseline。
- [ ] 每次 right-sizing 或 decommission 都有 baseline 前後比較紀錄。
- [ ] 已用 queue／buffer／batching 壓平 demand peak，fleet 利用率有監控。
- [ ] 運算方法同硬件選擇有按問題複雜度評估（避免過度使用 ML／通用實例）。
- [ ] 有定期 efficiency review，並在需求變化後重新 baseline。
