## 1. 對應框架範圍

**COST03 Manage the lifecycle of resources**（官方問題：`COST03: How do you manage the lifecycle of your resources?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost03.html

此問題要求由 provisioning 到 decommissioning 管理資源生命週期，令資源與業務實際需要保持一致：追蹤資源用途及預期結束日期、監察使用率、按需求調整及退役資源，並執行資料保留政策。涵蓋 COST03-BP01 至 COST03-BP03。

## 2. 圖解導讀

### ① Lifetime Tracking
- **Resource context / Tags + resource inventory**：每個資源帶有用途、owner、環境及預期結束日期，配合 resource inventory（例如 AWS Resource Explorer、Config）掌握全貌。
- **Scheduled lifecycle review**：定期檢視資源清單，令退役成為基於數據的決定，而唔係臨時調查。

### ② Lifecycle Management
- **Monitor utilization**：跨整個 estate 監察使用率，主動浮出閒置及低使用率資源，包括由自動化建立的資源。
- **Automated scaling**：以 auto scaling 令 provisioned capacity 跟隨真實需求。
- **Retire & decommission**：有程序安全退役資源、保留必要 snapshot 及清理相關依賴。

### ③ Automated Operations
- **IaC-provisioned resources**：所有由 IaC 建立的資源自動帶有生命週期 tag，避免漏網之魚。
- **Scheduled cleanup jobs**：用 AWS Config、Lambda、SSM 等定期清理未符合政策的資源。
- **Design for resources appearing & disappearing**：架構要能容忍資源隨時出現及消失，例如使用無狀態服務及動態服務發現。

### ④ Data Retention
- **Retention policy by data class**：按資料類別及合規要求定義保留期限。
- **S3 lifecycle · backup expiry · DynamoDB TTL**：以原生生命週期規則自動到期刪除或轉存，減少長期儲存成本。
- **Audit retention compliance**：定期稽核保留政策執行情況，兼顧合規及成本。

## 3. 架構設計要點

- **生命週期 tag 由第一天開始**：在 IaC module 中強制要求 owner、end date，並以 Config 規則檢查。
- **自動清理要安全**：清理 job 先標記、通知、再刪除，並設有排除清單及審批流程，避免誤刪生產資源。
- **Scaling 與退役相輔相成**：唔好只靠加資源應付高峰，亦要以退役及 rightsizing 控制長期基線成本。
- **資料保留要同備份策略一齊設計**：保留期過長會增加儲存成本，過短則有合規風險，需按 data classification 定政策。
- **定期審視自動建立的資源**：CI/CD、測試環境、snapshot 等最容易累積遺留成本，要納入 inventory 及清理範圍。

## 4. 落地檢查表

1. 所有資源都有 owner、用途、環境及預期結束日期 tag，並有定期 lifecycle review。
2. 已啟用使用率監察，能識別閒置及低使用率資源。
3. 清理及退役有自動化流程，並具備安全防護及記錄。
4. 各資料類別有文件化 retention policy，並以 S3 lifecycle / TTL / backup expiry 執行。
5. 用 Well-Architected Tool COST03 逐條 BP 檢查並記錄風險。
