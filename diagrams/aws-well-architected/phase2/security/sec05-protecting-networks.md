## 1. 對應框架範圍

Security Pillar — **SEC05: How do you protect your network resources?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec05.html

本題涵蓋網路資源防護：依功能、資料敏感度與行為建立網路分層、以 least privilege 控制層內與層間流量、在邊界實施檢查式防護，以及將網路控制自動化並界定中央與工作負載團隊的 ownership。Identity 與資料層加密分別由 SEC02/SEC03 與 SEC08/SEC09 處理。

## 2. 圖解導讀

### ① Layered Network Design
- **Public Edge Layer** 以 CloudFront、WAF、ALB 等處理對外入口，與內部資源分離，避免公開入口成為橫向移動的跳板（SEC05-BP01）。
- **Private Application Layer** 將應用元件放在 private subnets，僅允許必要路徑進入。
- **Data Layer** 以獨立的隔離子網段與安全群組保護最敏感資料，讓防護隨接近資料而收緊。
- **VPC Endpoints / PrivateLink** 讓工作負載透過私有路徑存取 AWS 服務與其他 VPC 的服務，減少不必要的網際網路暴露。

### ② Flow Control & Inspection
- **Security Groups / NACLs** 僅允許工作負載實際需要的雙向流量，依功能分組而非整體放行（SEC05-BP02）。
- **Egress Control** 以 NAT、Route 53 Resolver DNS Firewall 等限制對外目的地，避免只控 ingress 而忽略資料外傳或 C2 通道。
- **Transit Gateway** 提供跨 VPC/帳戶的分段路由，集中管理層間連線。
- **AWS Network Firewall** 在邊界進行 stateful/stateless 檢查、IDS/IPS 與 threat intelligence 規則過濾（SEC05-BP03）。
- **VPC Flow Logs / GuardDuty** 提供流量可視性與異常偵測，建立正常流量 baseline。
- **Central Network Logs** 將跨帳戶網路日誌集中，形成組織級的流量可視性。

### ③ Automation & Ownership
- **Central vs Workload Ownership** 明確劃分中央安全/網路團隊與工作負載團隊的責任，兼顾標準化與工作負載特定需求。
- **IaC Network Templates** 以版本控制定義 VPC、subnet、SG、防火牆規則，避免手動設定造成環境漂移（SEC05-BP04）。
- **Validation Pipeline** 在部署前檢查網路政策與合規規則。
- **AWS Firewall Manager** 在組織層集中部署與管理防火牆政策，確保新帳戶自動受保護。
- **AWS Config** 持續偵測網路設定漂移並觸發修正。

## 3. 架構設計要點

- **以邊界取代單一外圍**：將網路視為多層邊界，公開入口、應用層與資料層各自隔離，降低單一入侵點的橫向擴散。
- **Ingress 與 egress 同時管控**：只做 ingress 過濾會留下外傳與命令控制通道；以 DNS Firewall、防火牆規則與端點政策限制出站。
- **檢查深度與延遲取捨**：深入封包檢查與 TLS 終結提升偵測力，但增加延遲、成本與憑證管理複雜度，應按資料敏感度分層部署。
- **以 IaC 與 Firewall Manager 規模化**：網路控制跨多帳戶且持續變動，手動設定必然漂移；用 pipeline 驗證與組織級政策維持一致。
- **建立正常流量基準**：光靠 port/protocol 過濾會被合法路徑濫用掩蓋，需以 flow logs 與 baseline 找出異常行為。

## 4. 落地檢查表

- [ ] 公開入口與內部/資料層已分離，網路分層反映功能與資料敏感度。
- [ ] 每個邊界只允許必要雙向流量，security groups 與 NACLs 沒有過寬規則。
- [ ] 出站流量受控（NAT、DNS Firewall、防火牆政策），並有流量日誌與異常偵測。
- [ ] 層間與邊界流量經過 Network Firewall 等檢查，規則包含 threat intelligence 並定期更新。
- [ ] 網路設定以 IaC 與 pipeline 部署，Firewall Manager / Config 覆蓋所有帳戶並偵測漂移。
