## 1. 對應框架範圍

Security Pillar — **SEC07: How do you classify your data?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec07.html

本題涵蓋資料分類與生命週期：建立組織級分類方案與處理規則、依敏感度配置防護與隔離、自動化敏感資料識別與分類，以及依分類管理保留、轉換、銷毀、備份與 provenance。資料靜態與傳輸加密的具體控制由 SEC08 與 SEC09 說明。

## 2. 圖解導讀

### ① Scheme & Data Inventory
- **Classification Levels** 由組織統一定義敏感度等級與各等級的處理規則，工作負載直接套用而非各自憑直覺判斷（SEC07-BP01）。
- **Data Catalog & Inventory** 記錄工作負載持有哪些資料、存放位置、擁有者，以及相關法律與合約義務，並隨變更維持最新。
- **Workload Mapping** 將工作負載資料對應到組織分類方案，遇到方案不適合實際情況時回報 gap 給中央治理單位。
- **Automated Classification Tags** 以一致的標籤/中介資料讓自動化政策與存取控制可依分類運作。

### ② Controls Sized to Sensitivity
- **Controls by Sensitivity** 依分類等級調整加密、存取控制、保留與監控強度，把資源集中在最高風險資料（SEC07-BP02）。
- **Isolation Boundaries** 以帳戶、VPC、prefix 或資料集等邊界隔離不同敏感度資料，避免只靠政策文件隔離（SEC07-BP02）。
- **Policy Guardrails** 以 SCP、Config rules 與 IAM 條件強制執行分類對應的控制，降低人為遺漏。

### ③ Discovery, Lifecycle & Provenance
- **Amazon Macie** 自動探索 S3 中的敏感資料，持續盤點實際資料位置（SEC07-BP03）。
- **Pre-Production Classification** 在資料進入正式環境前於 pipeline 掃描與標記，避免敏感資料未分類就上線（SEC07-BP03）。
- **Continuous Classification** 在執行環境持續掃描，因應資料複製、轉換與成長。
- **Unauthorized Location Alerts** 當敏感資料出現在不應出現的位置時發出告警並觸發處理。
- **Retention & Transformation / Secure Destruction** 依分類設定保留、轉換與安全銷毀規則（SEC07-BP04）。
- **Isolated Immutable Backups** 將備份放在與來源隔離且不可變的位置，避免單一事件同時破壞線上資料與備份。
- **Data Provenance** 追蹤資料來源與轉換歷程，便於調查與稽核。

## 3. 架構設計要點

- **分類寧可清楚可執行，不要過度細碎**：太少等級無法區分風險，太多等級則難以一致套用；以能對應明確處理規則的等級為宜。
- **避免雙向錯誤**：分類過低會使受法規或合約保護的資料防護不足；分類過高會讓一般資料背負昂貴控制、拖慢業務並讓團隊視政策為障礙。
- **自動化取代人工判斷**：透過 Macie、pipeline 掃描與持續偵測，让分類跟得上資料成長與移動，而不是一次性的表單工作。
- **隔離邊界要真的隔離**：不同敏感度資料若只靠政策區分，單一設定錯誤就可能全部暴露；以帳戶/子網/prefix 等實體邊界強化。
- **生命週期與備份一起設計**：保留、銷毀與備份策略應依分類制定，並確保備份隔離且不可變，以抵禦勒索軟體或未授權刪除。
- **保留 provenance**：追蹤資料來源與轉換有助於事故調查、合規證明與資料品質管理。

## 4. 落地檢查表

- [ ] 組織有正式分類方案與各等級處理規則，每個工作負載已將資料對應至方案。
- [ ] 已維護資料目錄，記錄資料種類、位置、擁有者與法律/合約義務並定期更新。
- [ ] 防護控制與隔離邊界依敏感度配置，並以 guardrails 強制執行。
- [ ] 敏感資料在進入生產前與執行環境中都被自動識別、標記，未授權位置會觸發告警。
- [ ] 保留、轉換、銷毀與備份策略依分類定義，備份隔離且不可變，並可追溯資料 provenance。
