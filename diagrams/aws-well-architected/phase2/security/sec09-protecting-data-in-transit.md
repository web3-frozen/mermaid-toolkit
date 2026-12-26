## 1. 對應框架範圍

Security Pillar — **SEC09: How do you protect your data in transit?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec09.html

本題涵蓋傳輸中的資料保護：憑證與私鑰的自動化生命週期管理、在進入、離開與內部流量上強制加密，以及認證通訊雙方身分並讓驗證結果連結到授權與監控。資料落地後的保護屬於 SEC08。

## 2. 圖解導讀

### ① Certificate & Key Lifecycle
- **AWS Certificate Manager** 自動化公有憑證的簽發、部署與續期，避免人工處理憑證（SEC09-BP01）。
- **ACM Private CA** 為內部服務簽發私有憑證，支撐 service-to-service TLS 與 mTLS。
- **Private Key Protection** 私鑰不應由人員手動複製或處理，而是留在受控的憑證管理服務中（SEC09-BP01）。
- **Automated Renewal** 自動部署、輪替與撤銷憑證，減少到期中斷風險。
- **Expiry & Revocation Monitor** 持續監控憑證效期與撤銷狀態，並在到期前自動續期（SEC09-BP01）。

### ② Enforce Encryption in Transit
- **Modern TLS Policy** 於 ALB、CloudFront、API Gateway 等終結點選擇支援 TLS 1.2+ 與強密碼套件的 listener policy（SEC09-BP02）。
- **TLS 1.2+ Strong Ciphers** 優先 TLS 1.3，停用舊版協定與缺乏 forward secrecy 的密碼套件。
- **Refuse Plaintext** 不再接受明文 port，HTTP 一律重新導向 HTTPS，不讓端點同時提供加密與明文服務（SEC09-BP02）。
- **Internal Service-to-Service TLS** 內部流量同樣加密與驗證，不因位於私有網路就假設可信（SEC09-BP02）。
- **VPC Endpoints / PrivateLink** 提供私有連線路徑，減少流量經過不受控網路。

### ③ Authenticate Communications
- **Verify Peer Identity** 雙方在交換資料前驗證對方憑證與身分，不可停用憑證驗證（SEC09-BP03）。
- **Mutual TLS** 在需要強雙方認證的服務間使用 mTLS，可搭配 service mesh 管理憑證輪替。
- **Identity-Based Authorization** 以 IAM、SigV4 等機制依身分授權，而不是只靠網路位置（SEC09-BP03）。
- **Request Attribution** 透過 access logs、CloudTrail 等將請求對應到已知身分。
- **Anomaly Monitoring** 監控非預期流量與認證失敗，讓異常通訊成為可見訊號。

## 3. 架構設計要點

- **TLS 終結位置取捨**：在 ALB/CloudFront 終結可簡化憑證管理，但後端到 LB 可能需重新加密；高敏感流量應考慮端到端 TLS 或 mTLS。
- **加密與身分驗證不可偏廢**：只加密不驗證對方身分可能把資料送到錯誤端點；只驗證身分而不加密仍會曝露內容，兩者必須並行。
- **憑證自動化優先**：以 ACM/ACM Private CA 與自動續期取代人工流程，避免憑證過期造成服務中斷或私鑰外流。
- **內部網路不等於可信**：攻擊者取得內部立足點後，未加密或未驗證的 service-to-service 流量會成為橫向移動通道；依資料敏感度逐步導入 TLS/mTLS。
- **網路位置不能當唯一授權**：任何到達服務的請求都應驗證呼叫者身分，並以 IAM/SigV4 或政策授權，同時留下可歸因的日誌。

## 4. 落地檢查表

- [ ] 所有外部與內部憑證由 ACM / ACM Private CA 自動簽發、部署、續期與撤銷，且無人工接觸私鑰。
- [ ] 對外 listener 僅允許 TLS 1.2+ 與強密碼套件，明文 HTTP 一律拒絕或導向 HTTPS。
- [ ] 內部 service-to-service 流量依敏感度加密，必要處採用 mTLS。
- [ ] 所有通訊端點都會驗證對方身分，憑證驗證未被停用。
- [ ] 授權以呼叫者身分為基礎，請求可歸因到已知 principal 且異常流量會被監控。
