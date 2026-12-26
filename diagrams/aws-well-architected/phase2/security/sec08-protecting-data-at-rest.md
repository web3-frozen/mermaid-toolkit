## 1. 對應框架範圍

Security Pillar — **SEC08: How do you protect your data at rest?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec08.html

本題涵蓋靜態資料保護：跨所有儲存媒介預設加密、密鑰生命週期管理與稽核、以 tokenization/masking 等技術降低敏感資料曝光、最小權限存取與公開封鎖，以及以自動化和不可變備份維持防護與復原能力。傳輸中的資料保護屬於 SEC09。

## 2. 圖解導讀

### ① Key Management Lifecycle
- **AWS KMS Keys** 依資料分類映射金鑰，讓單一金鑰外洩或過度分享只影響該分類的資料，而非整個資料資產（SEC08-BP01）。
- **AWS CloudHSM** 在需要專用 HSM 或特定合規要求時提供額外控制。
- **Automatic Key Rotation** 自動輪替密鑰，降低長期使用同一金鑰的風險。
- **KMS Usage Audit** 透過 CloudTrail 與監控追蹤解密與金鑰操作，偵測異常使用模式（SEC08-BP01）。
- **KMS Encryption Context** 在政策與授權中使用額外 context 條件，強化 confused-deputy 防護。
- **Least-Privilege Key Policies** 確保最小權限且操作人員無法以明文接觸金鑰材料（SEC08-BP01）。

### ② Encryption & Data Access
- **Encrypt by Default** 對 S3、EBS、RDS、DynamoDB 等所有儲存預設加密，避免資料在不知不覺間以明文落地（SEC08-BP02）。
- **Block Public Access** 預設拒絕公開暴露（例如 S3 Block Public Access），降低設定錯誤造成的資料外洩。
- **Sensitivity Isolation** 依分類以不同帳戶、prefix 或金鑰隔離敏感資料。
- **Least-Privilege Data Access** 以 IAM 與 KMS 條件限制可解密的 principal；對需要降低合規範圍的欄位可採 tokenization 或 masking（SEC08-BP04）。

### ③ Automation & Recovery
- **IaC Protection Controls** 以版本控制與驗證過的模板定義加密、政策與備份設定（SEC08-BP03）。
- **SCP / Config Rules** 強制要求靜態加密與封鎖公開存取，於組織層防止例外繞過。
- **Drift Detection** 以 Config 等工具偵測偏離並自動修復（SEC08-BP03）。
- **Immutable Backups** 將備份存放於獨立帳戶並使用 Vault Lock 等不可變機制，讓勒索軟體或未授權刪除無法破壞復原副本。
- **Restore Validation** 定期測試從備份還原，確認復原程序與資料完整性真的可用。

## 3. 架構設計要點

- **金鑰粒度取捨**：每個分類或租戶各自一把 KMS key 可縮小外洩半徑並支援隔離，但會增加金鑰數量、政策管理與成本；應依敏感度與合規要求設計層級。
- **預設加密與強制執行並用**：光靠預設值仍可能被個別設定覆蓋，需以 SCP、Config 與 IaC 驗證持續強制。
- **Tokenization / masking 補足加密**：對於不需要保留原始值的欄位，tokenization 或 masking 可縮小 PCI/HIPAA 等合規範圍，但需處理格式與查詢需求。
- **密鑰操作必須可監控**：加密的強度取決於金鑰保護；限制誰能解密、記錄解密行為並對異常發出告警，才能偵測內部濫用或遭竊憑證。
- **備份要假設會被攻擊**：備份需與來源環境隔離、不可變且可驗證還原，才能應對勒索軟體與未授權刪除。

## 4. 落地檢查表

- [ ] 所有儲存服務預設加密，並以 SCP / Config 強制執行、阻擋未加密資源。
- [ ] KMS key 依資料分類規劃，具備最小權限 key policy、自動輪替與使用稽核。
- [ ] 沒有操作人員可明文接觸金鑰材料；高合規需求已評估 CloudHSM。
- [ ] 公開存取預設封鎖，敏感資料依分類隔離，存取以 IAM + KMS 條件限制。
- [ ] 防護設定以 IaC 管理並有 drift 自動修復；備份位於獨立帳戶、不可變且定期驗證還原。
