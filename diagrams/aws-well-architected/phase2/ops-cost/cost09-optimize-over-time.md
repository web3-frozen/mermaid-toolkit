## 1. 對應框架範圍

**COST09 Optimize over time**（官方問題：`COST09: How do you evaluate new services and optimize over time?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost09.html

此問題要求建立持續優化機制：按 workload 佔支出比例安排檢視週期、以總擁有成本評估、有意識地決定現代化時機，並持續採用新服務及定價模式。涵蓋 COST09-BP01 至 COST09-BP02。

## 2. 圖解導讀

### ① Spend-Based Review Cadence
- **Classify workloads by share of spend and business importance**：先按成本佔比、業務重要性及改動難度分類 workload。
- **Deep review quarterly or biannual**：佔成本約 10% 以上的 workload 每季或每半年做深入檢視。
- **Annual review**：影響較低的 workload 每年檢視一次，把有限精力集中在最有價值的地方。

### ② Assess Total Cost
- **Total cost of ownership**：檢視 scope 包括營運、維護及授權成本，而唔止資源費用。
- **Usage & cost trends**：分析使用量及成本趨勢，找出偏離預期的變化。
- **AWS Cost Optimization Hub · Trusted Advisor · Compute Optimizer**：利用 AWS 建議工具找出 rightsizing、閒置資源及節省機會。
- **Optimization candidates**：將發現整理成優化候選項目，按效益排序。

### ③ Modernize Deliberately
- **Evaluate new services, features and pricing models**：持續追蹤新服務及定價模式，評估是否適合現有 workload。
- **Migration cost vs compounding cost of aging components**：現代化決策要比較搬遷成本與繼續維護舊架構的長期累積成本。
- **Pilot & measure results**：先試點、量度實際效果，再決定是否全面推廣。

### ④ Adopt & Track
- **Implement validated changes / Realize savings**：落實已驗證的優化，並追蹤及報告實際節省，再回饋到下一輪檢視。

## 3. 架構設計要點

- **檢視頻率與成本影響掛鈎**：以 spend-based tiering 分配團隊時間，避免對小額資源做過度分析而忽略大額支出。
- **TCO 視角防止局部最優**：優化單一元件時要考慮對營運、維護及授權成本的影響，避免省了資源費卻增加人力。
- **現代化要有明確門檻**：以搬遷成本、風險、長期維護成本及業務價值決定何時現代化，並記錄決策理據。
- **先試點後推廣**：新服務或架構先在小範圍驗證效能、可靠性及成本，再全面採用。
- **追蹤實際節省**：把節省與 baseline 比較並納入報告，以數據證明優化成效並維持管理層支持。

## 4. 落地檢查表

1. 已按支出比例及業務重要性制定 workload 檢視週期及負責人。
2. 檢視範圍涵蓋 TCO（營運、維護、授權），並使用 Cost Optimization Hub 等工具輔助。
3. 現代化決策有比較搬遷成本與長期維護成本，並經試點驗證。
4. 已落實的優化有追蹤實際節省，並回饋到下一輪檢視。
5. 用 Well-Architected Tool COST09 逐條 BP 檢查並記錄風險。
