## 1. 對應框架範圍

Security Pillar — **SEC03: How do you manage permissions for people and machines?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec03.html

本題涵蓋授權與權限管理：將每個元件與人員的權限限縮至執行功能所需、以可擴展且集中化的機制決定授權、持續分析公開與跨帳戶存取，以及安全地與組織內外第三方分享資源。身分的建立與驗證方式屬於 SEC02。

## 2. 圖解導讀

### ① Least-Privilege Design
- **Distinct Identity per Component**：每個 workload component（服務、job、function）使用獨立 role，避免共用身分導致審計模糊與權限膨脹成聯集（SEC03-BP01）。
- **Least-Privilege Policies**：以 IAM Access Analyzer 與 policy checks 驗證政策，僅授予必要 actions 與 resources，並隨功能變更縮減權限。
- **Permission Boundaries · SCP**：以 boundary 與 SCP 限制最大權限範圍，降低誤設定或權限提升的影響。
- **Scoped Temporary Access**：以 STS session policies 等方式進一步限縮實際取得的臨時權限。
- **Access Reviews**：定期清理未使用權限與 drift，避免為專案暫時開放的權限永久留存。

### ② Centralized Authorization
- **Explicit Authorization Model**：明確描述 principal、action、resource 與 condition，讓授權邏輯不散落在各元件程式碼或資料庫表中（SEC03-BP02）。
- **Central Policy Engine**：以集中式、policy-based 機制（例如 AWS Verified Permissions）評估授權，將 authentication 與 authorization 分離。
- **Policy as Code**：政策納入版本控制、測試與審查，確保決策一致、可追溯且可審計。
- **Authorization Decision Log**：集中記錄授權決策與變更，便於稽核與除錯。

### ③ Public, Cross-Account & Third-Party Access
- **Public & Cross-Account Analysis**：以 IAM Access Analyzer 持續盤點對外與跨帳戶資源曝光（SEC03-BP03）。
- **Exposure Inventory**：維護公開與跨帳戶資源清單，記錄擁有者與核准狀態。
- **No Public by Default**：預設封鎖公開存取（如 S3 Block Public Access），例外需明確核准與監控。
- **Org Resource Sharing**：組織內以 AWS RAM、resource policies 與 SCP 建立信任邊界（SEC03-BP04）。
- **Third-Party Role Trust**：與第三方分享時使用 role trust + unique external ID + STS temporary credentials，避免 confused deputy（SEC03-BP05）。
- **Review & Revocation Cadence**：定期審查第三方與跨帳戶存取，確保能按既定週期撤銷。

## 3. 架構設計要點

- **以角色與條件取代長期金鑰**：每個元件獨立 role，加上 boundary、SCP 與條件鍵（如 MFA、來源帳戶、resource tag）形成多層防護。
- **集中授權引擎的取捨**：集中 policy engine 提供一致、可審計的決策，但需考慮額外呼叫延遲、可用性與政策模型維護成本；適合跨多服務的一致性授權需求。
- **預設拒絕公開**：公開或跨帳戶存取應經明確審批，並以 Access Analyzer 與 Config 持續監控，而不是只在事故時才盤點。
- **第三方存取的信任邊界**：使用 external ID 防止 confused deputy，搭配短效憑證與定期撤銷；避免直接把長期 access key 交給第三方。
- **權限會腐化**：功能下線後權限不會自動消失，需以 access review、last-accessed 資訊與自動化檢查持續修剪。

## 4. 落地檢查表

- [ ] 每個 workload component 使用獨立 identity，沒有跨元件共用高權限 role。
- [ ] 所有 IAM 政策符合 least privilege，並以 Access Analyzer 或 boundary 限制最大權限。
- [ ] 授權邏輯集中於 policy-based 機制或以版本控制管理，且決策可記錄與稽核。
- [ ] IAM Access Analyzer 已啟用，公開與跨帳戶資源有明確擁有者、審批與監控。
- [ ] 組織內分享經 RAM/SCP 邊界控管；第三方存取使用 external ID、短效憑證與定期撤銷。
