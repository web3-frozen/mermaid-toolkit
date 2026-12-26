## 1. 對應框架範圍

**FND06: How do you track, control, and optimize cloud spend across teams and workloads?**（Cloud financial management）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd06.html

本題界定成本可視性、標準化 attribution、共享 tooling、licensing 治理、outcome-based 指標同 commitment discount 策略（FND06-BP01 至 BP06），令各團隊為自己擁有嘅雲端支出負責。

## 2. 圖解導讀

### Cost and Usage Data Foundation
- **Cost and Usage Report 2.0**：啟用 CUR 匯出到 S3（可配合 Athena/QuickSight），提供最細緻、可回溯嘅成本同用量明細；遲開啟會令之前月份無法補回。
- **Cost Explorer**：提供按 service、tag、account 嘅快速查詢同視覺化。
- **Cost anomaly detection**：偵測異常支出並通知 owner，唔好等月結才發現。

### Standardized Attribution
- **Cost allocation tags**：標籤要喺 Billing 啟用為 cost allocation tag，否則有 tag 都入唔到成本報表。
- **Standard cost categories**：統一 team、product、environment、cost center 等維度，令 accountability 跟住資源而唔係集中喺中央 IT。
- **Budgets and forecasts**：每個 budget 有 owner 同檢視節奏，超支時有明確行動。

### Shared Tooling and Commercial Governance
- **Shared cost toolchain**：由 executive 到工程師都有按角色嘅 dashboards 同資料存取，避免各隊自建重複工具。
- **Licensing and third-party**：集中治理軟件授權、Marketplace 同第三方工具協議，避免 tooling 費用按總支出百分比膨脹。

### Optimization and Commitments
- **Outcome metrics**：用 unit cost（例如每 request、每客戶、cost vs revenue）衡量效率，而唔係單睇總支出。
- **Optimization reviews**：先 right-sizing／modernize，再考慮 commitment，否則會鎖死浪費整個 commitment term。
- **Commitment strategy**：按組織整體用量規劃 Savings Plans、Reserved Instances 同 volume-based pricing，隨 workload 演變重新平衡。

## 3. 架構設計要點

- **Tagging 由 provisioning 強制**：用 tag policies／IaC 強制標準 tags，並開啟 cost allocation tag，唔靠事後補標。
- **CUR 要盡早啟用**：CUR 唔會回溯，越早設定越早有完整歷史數據；配合 Athena/QuickSight 建立自助分析。
- **Commitment 採購集中化**：用 consolidated billing 嘅整體用量去買 commitment，避免每個團隊各自為政。
- **先優化後承諾**：right-sizing、modernize、關閉閒置資源之後才買 Savings Plans/RI，並定期檢視 utilization 同覆蓋率。
- **指標要有 owner 同節奏**：冇 owner 嘅 dashboard 只會變成「有人睇、冇人做」；每個 KPI 要對應檢視會議同行動。
- **成本同業務成果掛鈎**：unit economics 比總帳單更能反映效率改善，亦更易同產品團隊溝通。

## 4. 落地檢查表

- [ ] CUR 2.0 已啟用並匯出到 S3，具備查詢／dashboard 能力。
- [ ] 標準 cost allocation tags 已定義、強制套用並喺 Billing 啟用。
- [ ] Budgets 同 anomaly alerts 有明確 owner、threshold 同回應流程。
- [ ] 已定義 outcome-based cost KPIs（unit cost）並定期檢視。
- [ ] Commitment（Savings Plans/RI）有中央策略，購買前已完成 right-sizing 檢視。
