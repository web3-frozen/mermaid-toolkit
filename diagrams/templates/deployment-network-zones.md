## 1. 這張圖回答什麼問題

這張圖用**網路分區（network zones）**說明 defense-in-depth：Untrusted Network、DMZ、Private Application、Isolated Data、Management Zone 之間的流量與控制點。

適合用於 security architecture review、cloud landing zone 設計、以及 firewall/NetworkPolicy 規劃。

## 2. 圖解導讀

- **Untrusted Network**：Client 瀏覽器 / API consumer 與不受信任的 internet traffic。
- **Public / DMZ Zone**：WAF + CDN、Public Load Balancer、Bastion / Zero Trust Access。
- **Private Application Zone**：Application Pods / Autoscaling Group、Internal Identity / Secrets。
- **Isolated Data Zone**：Encrypted Database、Cache、Backup Vault。
- **Management Zone**：Observability、CI/CD with OIDC、SIEM / Audit Logs。
- 主流量：`Client → WAF → LB → App → DB/Cache`；不受信任 traffic 在 WAF 被阻擋。
- 橫向/管理流：CI/CD 以 OIDC 部署、Bastion break-glass、App logs/metrics 到 Observability → SIEM、DB backup。

## 3. 設計決策與取捨

- **Application 唔可以直接由 internet 觸達**：只有 DMZ entry point 對外；private subnets/private endpoints 隱藏內部拓撲。
- **Database zone 無 inbound from DMZ**：只接受來自 Private App 的特定 port，備份走備份網絡或 managed backup service。
- **Management Zone 獨立**：CI/CD 與 observability 需要特權/憑證，唔應與 application workload 混在同一信任域。
- **Break-glass 要審計**：Bastion 只作例外通道，配合 MFA、session recording、CloudTrail/alert。
- **不是所有流量都畫**：圖只保留有安全意義的路徑；實際 firewall rules 用表格另外管理。

## 4. 套用到你的環境

1. 把你環境的 VPC/subnet/security group 或 on-prem VLAN 對應到這五個 zone。
2. 逐一檢查跨 zone 流量：來源、目的地、port、protocol、審批 owner。
3. 將 CI/CD 改為 OIDC short-lived credentials，避免長期 access key。
4. 把 observability/SIEM log 流向和 retention 寫入設計，確保 audit trail 不會被 attacker 清除。
