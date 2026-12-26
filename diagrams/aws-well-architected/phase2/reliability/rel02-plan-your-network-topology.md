## 1. 對應框架範圍

**REL02：How do you plan your network topology?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02.html

呢個能力講點樣為可靠性規劃網路拓撲：為公開 endpoint 建立高可用連線、在雲端同 on-premises 私網之間提供冗餘路徑，並預先規劃 addressing 同網路結構，令單一 component、path 或 location 故障都唔會切斷用戶同 workload、或 workload 同其依賴之間的連線。對應 REL02-BP01 同 REL02-BP02。

## 2. 圖解導讀

### ① 公開入口與 DNS
- **Route 53** 用 health checks 同 failover routing，將流量由不健康 endpoint 移走；服務要用 domain name 而唔係硬編碼 IP，否則 DNS failover 形同虛設。
- **CloudFront** 從全球 edge location 提供可快取內容，降低 origin 負載同縮短用戶路徑。
- **AWS Shield 同 WAF** 保護公開 endpoint 免受 volumetric 同 application-layer DDoS 攻擊。
- **ALB 或 API Gateway** 應部署成 Multi-AZ endpoint，避免單一 AZ 故障令入口消失。

### ② 私有網路冗餘
- **Direct Connect** 應有兩條以上 diverse connection，最好走不同 physical route 同 provider；**Site-to-Site VPN** 可作為備援路徑。
- **BGP dynamic routing** 會自動將流量切去健康路徑，唔使等 operator 手動改 route；備援路徑容量要足夠承接 full traffic。
- **Transit Gateway** 集中連接多個 VPC 同 on-premises 網路；**PrivateLink** 或 private endpoint 令服務經私網存取，減少公開暴露。
- **Multi-AZ VPC 同 subnets** 確保 workload 同網路元件跨 AZ 分佈。

### ③ 尋址與驗證
- **VPC IPAM** 統一規劃唔重疊的 CIDR，並為未來 Region、account 同 cell 預留 address space。
- Multi-Region address plan 避免日後 extension 時出現 overlap 或要重新編號。
- 定期測試 failover path，並監控 BGP session、VPN tunnel 同 Direct Connect 狀態；未測試的備援路徑行為同恢復時間都係未知。

## 3. 架構設計要點

- **冗餘要 independent**：兩條連線如果共用同一 provider、同一 physical route 或同一 device，仍然係 single point of failure；代價係成本同採購複雜度上升。
- **動態路由優先**：用 BGP 自動收斂，備援路徑平時就要有一定容量，唔好等到故障時才發現備援頻寬不足。
- **DNS 驅動 failover**：health check 要測到 application 層而唔止 TCP port；DNS TTL 取捨係縮短 failover 時間 vs 增加查詢量。
- **Edge 保護**：CDN 加 Shield/WAF 同時改善延遲同吸收攻擊，但 cache invalidation 同 content 新鮮度要設計清楚。
- **Address plan 先行**：非重疊 CIDR、預留 grow space、避免 asymmetric routing；用 IPAM 減少人手出錯。

## 4. 落地檢查表

- [ ] 公開 endpoint 有 DNS health check failover，服務唔依賴硬編碼 IP。
- [ ] 私網連線有兩條以上 diverse path，備援路徑容量足夠。
- [ ] Direct Connect、VPN、BGP session 有監控同 alarm。
- [ ] CIDR plan 唔重疊，並預留未來 Region 同 account 空間。
- [ ] 定期演練網路 failover，並記錄收斂時間同問題。
