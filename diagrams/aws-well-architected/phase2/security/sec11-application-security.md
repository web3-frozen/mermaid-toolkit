## 1. 對應框架範圍

Security Pillar — **SEC11: How do you incorporate and validate the security properties of applications throughout the design, development, and deployment lifecycle?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec11.html

本題涵蓋將安全內建於軟體生命週期：團隊 ownership 與訓練、安全編碼規範與程式碼審查、跨生命週期的自動化測試與滲透測試、套件與依賴的集中管理、程式化部署，以及 pipeline 本身的安全評估。其他 identity、網路或資料控制不在此題重複探討。

## 2. 圖解導讀

### ① Ownership, Standards & Review
- **Team Security Ownership**：開發團隊擁有本身軟體的安全決策，受過 threat modeling 與 secure coding 訓練，並有權延後高風險發布（SEC11-BP01）。
- **Risk Escalation Path**：對高風險或新穎問題有清楚的升級管道，讓團隊不是單打獨鬥。
- **Secure Coding Guidelines**：依技術棧客製化公認的安全編碼標準，並透過工具與審查強制執行（SEC11-BP02）。
- **Peer Code Review**：以程式碼審查攔截常見缺陷類別，並讓規範持續被實踐（SEC11-BP05）。

### ② Automated & Manual Testing
- **Automated Security Testing**：在 repo 與 build 階段執行 SAST、SCA、密鑰掃描與 IaC 掃描，將結果與修補建議回饋開發者（SEC11-BP03）。
- **DAST & API Testing**：在 pipeline 對執行中的應用與 API 進行動態測試。
- **Regular Penetration Testing**：定期由熟練人員測試自動化工具難以覆蓋的商業邏輯與新穎漏洞（SEC11-BP04）。
- **Findings Tracked**：所有測試與滲透測試 finding 都有擁有者並追蹤至修復完成，高風險項目在發布前解決（SEC11-BP03、SEC11-BP04）。

### ③ Supply Chain, Deployment & Pipelines
- **Central Package Repository**：以 CodeArtifact 等集中來源掃描、核准與快取第三方套件，避免 build 直接依賴公開 repo（SEC11-BP06）。
- **SBOM & Approved Dependencies**：維護 SBOM、鎖定版本，並由 Dependency Risk Review 阻擋高風險套件。
- **Signed Artifacts**：建置產物需簽章並驗證 provenance，確保來源可信（SEC11-BP07）。
- **CI/CD Pipeline**：透過自動化 pipeline 部署，禁止手動部署繞過控制（SEC11-BP07）。
- **One Artifact Promoted**：同一份已簽章 artifact 原封不動地從開發晉升到正式環境，確保「測試的版本等於發布的版本」。
- **No Persistent Prod Access / Pipeline Security Assessment**：移除對正式環境的長期人工存取，pipeline 權限最小化且其安全控制不可被繞過，並定期重新評估（SEC11-BP08）。

## 3. 架構設計要點

- **Left shift 與自動化**：在 repo/build 階段就執行安全測試，修復成本最低；但要提供可操作的修補指引，並處理誤報與開發者摩擦。
- **手動與自動互補**：SAST/DAST/SCA 擅長重複性缺陷與回歸檢查，滲透測試與程式碼審查則補足商業邏輯與設計層風險，兩者都不能省略。
- **Supply chain 控制**：透過私有套件倉庫、依賴審核、SBOM 與簽章，降低第三方套件遭竄改或 build 中斷的風險。
- **Pipeline 是高價值工作負載**：Pipeline 能部署到正式環境，必須最小權限、控制不可繞過、定期評估；部署應使用同一份簽章 artifact 原封不動晉升。
- **團隊 ownership 需要配套**：沒有訓練與授權，ownership 只是口號；需要明確的安全規範、審查文化與升級管道支援。

## 4. 落地檢查表

- [ ] 開發團隊受過 secure coding / threat modeling 訓練，並有明確的高風險升級管道。
- [ ] 安全編碼規範已依技術棧客製化，並透過 peer review 與自動化工具強制執行。
- [ ] SAST/SCA/密鑰/IaC 掃描與 DAST 已嵌入 pipeline，且定期執行滲透測試並追蹤修復。
- [ ] 第三方套件僅從受控集中倉庫取得，具掃描、核准、鎖版與 SBOM。
- [ ] 部署完全程式化、產物簽章、同一 artifact 晉升，pipeline 最小權限且控制不可繞過並定期評估。
