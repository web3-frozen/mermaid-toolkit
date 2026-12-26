## 1. 對應框架範圍

**FND07: How do you design, secure, and centrally manage network connectivity across the enterprise?**（Networking and connectivity）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd07.html

本題界定企業級網絡基礎：集中規劃拓撲、IP 位址同混合連線，統一 north-south／east-west 防護檢查，以及集中 DNS 管理（FND07-BP01 至 BP03），並以 self-service pattern 俾 workload 團隊安全咁使用。

## 2. 圖解導讀

### Central Network Foundation
- **IP address plan**：用 VPC IPAM 等工具中央規劃 CIDR，預留新 Region、收購同 hybrid partner 所需空間，避免日後 renumbering。
- **Transit Gateway hub**：以 hub-and-spoke 方式連接 VPC 同 on-prem，集中管理路由同 segmentation。
- **Direct Connect and VPN**：按頻寬、延遲、可靠性需要選擇 dedicated connection 或 VPN，作為 hybrid 存取路徑。
- **Shared services VPC**：集中放共享服務（例如 AD、endpoint、proxy），以 RAM 分享 subnet 或經 TGW 存取。

### Centralized Protection and Inspection
- **AWS Network Firewall**：喺 inspection VPC 集中檢查進出流量，確保所有帳戶套用一致政策。
- **Segmentation**：用 security groups、NACLs 同 routing／TGW route tables 表達 least-privilege 連線，prod 同 non-prod、唔同 trust level 之間有清楚邊界。
- **WAF and Shield**：edge 層防護 web 攻擊同 DDoS，配合 CloudFront/ALB 使用。

### Centralized DNS Management
- **Route 53 Resolver**：集中處理 VPC 同 on-prem 之間嘅 DNS 查詢，outbound/inbound endpoint 支援 hybrid resolution。
- **Private hosted zones**：集中管理內部域名，透過 RAM 分享到 workload accounts，配合 ACM 憑證簽發。
- **Resolver DNS Firewall**：統一 filtering 同 failover 行為，阻擋惡意域名，並確保 Region／元件故障時 DNS 仍然可解析。

### Self-Service Consumption and Validation
- **Vetted IaC network modules**：將標準網絡 pattern 包裝成 self-service modules，令團隊唔使開 ticket 都跟到標準。
- **Reachability and Network Access Analyzer**：持續驗證 segmentation 同可達性，確保冇意外開放嘅路徑，亦方便 review firewall 同 allow list。

## 3. 架構設計要點

- **Network as a product**：中央網絡團隊提供 self-service pattern、文件同例外流程，否則團隊會繞過標準自行搭建，令治理失效。
- **IP plan 要為未來預留**：IPAM 分層分配（Region → environment → VPC），預留充足 growth buffer，減少 renumbering 風險。
- **集中檢查但避免單點**：inspection VPC 同防火牆要考慮 AZ 高可用同 scale，並標準化各帳戶嘅 egress 路徑。
- **DNS 集中營運**：單一 owner 管理 hosted zones、Resolver rules、DNS Firewall 同域名續期，避免憑證簽發同 troubleshooting 被拖慢。
- **規則生命週期管理**：firewall、WAF、segmentation rules 要定期 review 同自動化驗證，避免 allow list 越積越闊。
- **以實測驗證而非假設**：用 Reachability Analyzer 同 Network Access Analyzer 持續 assert 隔離政策。

## 4. 落地檢查表

- [ ] 已用 IPAM 訂立組織 IP plan，CIDR 有明確 growth reserve。
- [ ] 所有 VPC 同 hybrid 連線經中央 Transit Gateway／inspection VPC 並套用一致防火牆政策。
- [ ] DNS 由中央 Route 53 Resolver 同 private hosted zones 管理，有 DNS Firewall 同 failover 設計。
- [ ] 標準網絡 pattern 以 IaC modules／self-service 形式提供，並有例外審批流程。
- [ ] 定期用 Reachability Analyzer／Network Access Analyzer 驗證 segmentation，並 review firewall 規則。
