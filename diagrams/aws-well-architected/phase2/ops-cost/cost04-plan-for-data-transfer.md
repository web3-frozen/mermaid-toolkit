## 1. 對應框架範圍

**COST04 Plan for data transfer**（官方問題：`COST04: How do you plan for and optimize data transfer costs?`）  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/cost04.html

此問題要求由設計階段開始規劃資料傳輸成本：記錄資料在服務及環境之間如何流動、部署前建模傳輸成本、隨使用及價格變化持續檢視設計。Data transfer 與效能、可靠性及安全息息相關，唔應默認選擇最便宜路徑。涵蓋 COST04-BP01 至 COST04-BP03。

## 2. 圖解導讀

### ① Map Paths & Pricing
- **Document network paths**：記錄資料流動的起點、終點及頻率（例如跨 Region、跨 AZ、互聯網 egress、VPN）。
- **Attach transfer pricing**：為每條路徑標示對應的收費（例如 cross-AZ、cross-Region、internet egress），令成本可歸屬到產生流量的 workload。
- **Shared network components**：共享網絡元件（例如 Transit Gateway、NAT Gateway）要有明確分攤方法，令費用落到使用團隊。

### ② Model Before Deploy
- **Model transfer cost across usage levels**：在設計階段以不同使用量水平建模傳輸成本，而唔係只看現有支出。
- **Compare architectural options**：以 projected cost 比較不同架構選項（例如同 Region 內服務 vs 跨 Region）。
- **Weigh cost vs latency, resilience and security**：成本只是一個維度，要同時考慮延遲、災難復原及合規要求，避免盲目壓低成本。

### ③ Optimize Design
- **Keep traffic in Region / AZ**：把會頻繁通訊的服務放在同一 AZ / Region，避免不必要的 cross-AZ 流量及 hairpinning。
- **CloudFront · VPC endpoints · PrivateLink · Direct Connect**：以 CDN、VPC endpoint、PrivateLink、Direct Connect 等路徑選項降低 egress 及數據處理費用。
- **Service placement**：把 storage、compute、analytics 放在同一 Region，減少跨區傳輸及額外 hop。

### ④ Revisit Continuously
- **Revisit as workload grows / pricing changes**：隨 workload 成長及 AWS 價格或新服務推出，重新檢視路徑設計及成本模型。

## 3. 架構設計要點

- **Data flow diagram 要連同成本標示**：把網絡路徑同 transfer pricing 一齊畫在架構圖，設計評審時同步考慮成本。
- **跨 AZ 流量要謹慎**：高可用架構需要跨 AZ，但可透過親和性路由、AZ-aware 服務減少不必要的 cross-AZ 通訊。
- **Egress 用 CloudFront / VPC endpoint 分流**：互聯網出口經 CloudFront 或 edge 服務，AWS 服務存取經 VPC endpoint，減少 NAT Gateway 及 egress 費用。
- **共享網絡成本要分攤**：NAT、Transit Gateway 等費用按流量分攤至團隊，令使用者在設計時感受到成本。
- **唔好為省傳輸費犧牲韌性**：跨 Region 複製及備份是可靠性需要，應以建模量化成本，而唔係直接刪除。

## 4. 落地檢查表

1. 架構圖或文件中記錄主要資料流路徑及對應的 transfer pricing。
2. 新架構或重大改動在部署前有 data transfer 成本模型及選項比較。
3. 共享網絡元件（NAT、Transit Gateway 等）有分攤方法。
4. 已評估 CloudFront、VPC endpoint、PrivateLink、Direct Connect 等減費方案。
5. 定期隨使用量及價格變化重新檢視 data transfer 設計。
