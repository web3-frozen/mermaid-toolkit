## 1. 這張圖回答什麼問題

Mindmap 用放射狀結構整理**架構治理（Architecture Governance）** 的面向，適合 workshop 白板、brainstorming、或解釋 architecture review 範疇。

它唔係交付計劃或系統圖，而係「討論框架 / checklist」。

## 2. 圖解導讀

- **Business**：Outcomes & KPIs、Capability map、Risk appetite — 先問為什麼要做。
- **Application**：Domain boundaries、Integration contracts、Lifecycle & ownership。
- **Data**：Classification、Lineage & quality、Retention & residency。
- **Technology**：Reference patterns、Resilience & DR、FinOps & sustainability。
- **Security**：Identity & least privilege、Segmentation & encryption、Logging & incident response。
- **Delivery**：Architecture Decision Records (ADR)、Design reviews、Compliance evidence。

## 3. 設計決策與取捨

- **每個 branch 保持少數子項**：mindmap 用於引導討論，唔係窮盡所有細節；細節放對應文件/checklist。
- **治理要覆蓋 business 到 delivery**：唔好只講 technology controls；business outcome 和 delivery evidence 同樣重要。
- **用於 review 入口**：每次 design review 可以用呢六個维度快速 check 有冇漏。
- **可視化唔等於責任分配**：建議另加 RACI/owner matrix 或 link 去 team topology 圖。

## 4. 套用到你的環境

1. 把 root 換成你組織的 governance framework 名稱。
2. 在每個 leaf 後面加上 owner / policy link / review frequency。
3. 配合 ADR 和 architecture review board (ARB) 流程使用。
4. 定期更新（例如每季）以反映新技術和合規要求。
