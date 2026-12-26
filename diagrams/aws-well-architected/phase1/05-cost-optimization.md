## 1. 對應框架範圍

Cost Optimization pillar 對應 **10 個問題（COST01–COST10）**：cloud financial management、monitor cost & usage、resource lifecycle、data transfer、service selection、resource type/size/number、pricing models、demand & supply、optimize over time、automate operations。  
官方入口：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html

## 2. 圖解導讀

### ① Cost Visibility & Attribution
- CUR 2.0（Cost and Usage Report）+ Athena/QuickSight 提供明細分析；統一 cost allocation tags（owner/app/env/cost-center）。
- AWS Budgets + anomaly detection 及早發現異常開支；建立 unit economics（例如 cost per request / tenant）而不只看總額。

### ② FinOps Governance
- Tag policies、SCP、account/OU ownership 令成本可以追蹤到 owner。
- Showback/chargeback 和 forecast 讓團隊對成本負責；每月 review 與 planning。

### ③ Workload Optimization
- Compute Optimizer rightsizing；Savings Plans / Reserved Instances 用於穩定 baseline；Spot 用於可中斷工作；Graviton/modern instance 提升 price-performance。
- Auto Scaling、serverless、queue-based elasticity 按需求供應 resource。

### ④ Resource & Data Lifecycle
- S3 lifecycle / Intelligent-Tiering、EBS gp3、snapshot 清理。
- 規劃 data transfer（CloudFront、private endpoints、同 region 內 keep traffic）。
- 關閉 non-prod 非工作時間、清理 orphan resource（unattached EBS/ELB/RDS snapshots）。

### ⑤ Continuous Optimization Loop
- 每月 FinOps review → owner action items → 量測 savings 和 guardrail 效果 → 再優化。
- 成本優化是持續 process，不是一次性 report。

## 3. 設計決策與取捨

- **Cost vs Performance/Reliability**：Spot/rightsizing 可能影響 SLA；要按 workload criticality 分級。
- **Commitment 彈性**：Savings Plans 換折扣但鎖定承諾；只覆蓋可預測 baseline。
- **Serverless vs 自管**：低使用量時 serverless 省錢；高穩定吞吐時自管/預留可能更便宜。
- **Tagging 完整性**：無 tag 就無法歸屬成本；用 policy 和 IaC 強制。

## 4. 落地檢查表

1. 所有 resource 有 owner、application、environment、cost-center tags；tag policy 已啟用。
2. CUR/Athena 或 Cost Explorer 定期報表 + budgets/anomaly alerts。
3. 每月 FinOps review 有 tracked action items 和 savings 量化。
4. Baseline 使用 Savings Plans/RI；batch/flexible 使用 Spot 並有 interruption handling。
5. 定期清理 orphan resources、snapshots 和 non-prod idle capacity。
