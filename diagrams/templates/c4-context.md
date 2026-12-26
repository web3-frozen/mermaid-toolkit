## 1. 這張圖回答什麼問題

C4 System Context 是 C4 模型的第一層，用來回答：**「這個系統為誰服務、邊界在哪裡、依賴哪些外部系統？」**  
適合用於 project kickoff、架構評審開場、或向非技術 stakeholder 解釋系統全貌。

## 2. 圖解導讀

- **Person（Customer）**：主要使用者，經 HTTPS 使用入口網站。
- **Person（Support Agent）**：內部支援人員，協助客戶處理入口網站上的個案。
- **System（Customer Portal）**：本次架構的 scope，所有內部元件與部署細節都收斂在這一點，不在這一層展開。
- **System_Ext（Identity Provider）**：外部或企業 IdP，透過 OIDC/SAML 負責認證。
- **System_Ext（Payment Gateway）**：第三方支付，處理卡與電子錢包交易。
- **System_Ext（CRM）**：客戶資料與 case 的來源系統，經 REST/HTTPS 同步。
- 每條 `Rel(...)` 都標示**意圖 + 協定**，令讀者知道整合方向與技術邊界。

## 3. 設計決策與取捨

- **只畫關聯，不畫技術堆疊**：context 圖的價值是邊界與利害關係人；把資料庫、queue、Kubernetes 放進來會模糊焦點。
- **外部依賴要顯式列出**：IdP、支付、CRM 都屬於信任邊界與故障邊界，亦係 threat modeling 的起點。
- **標示協定**：OIDC、REST/HTTPS 等 label 方便之後推導 network policy 與 data flow。
- **避免雙向箭頭**：每條線只表達一個主要方向，減少閱讀歧義。

## 4. 套用到你的環境

1. 把 `Customer Portal` 換成你負責的系統名稱，確認系統邊界。
2. 列出所有 Person（含 Admin、Partner、外部 auditor 等）與外部 System_Ext。
3. 在架構評審時用此圖確認：哪些依賴由我們控制、哪些依賴需要 SLA / rate limit / fallback。
4. 下一層用 `C4 Container` 展開系統內部；跨系統流程用 `C4 Dynamic` 或 sequence diagram。
