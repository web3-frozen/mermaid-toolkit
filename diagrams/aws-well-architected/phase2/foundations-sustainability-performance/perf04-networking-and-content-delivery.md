## 1. 對應框架範圍

**PERF04: How do you select and configure networking to meet performance requirements?**（Networking and content delivery）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/perf04.html

本題界定如何理解網絡對效能嘅影響、按實測需求評估 networking features 同 connectivity、用 load balancing 分散流量、選擇合適 protocol、按用戶同資料位置部署，以及從 telemetry 調校網絡配置（PERF04-BP01 至 BP07）。

## 2. 圖解導讀

### Network Requirements and Placement
- **Documented network requirements**：在設計階段就記錄 latency、bandwidth、throughput、jitter、protocol 同 traffic pattern，而唔係等變慢才診斷。
- **Placement choice**：將 resource 放近用戶同資料依賴（Region／AZ），明白物理距離造成嘅 latency floor。

### Connectivity, Load Balancing, and Protocols
- **Dedicated connectivity**：按 hybrid 流量需要選擇 AWS Direct Connect 或 VPN，並理解頻寬、延遲同可靠性差異。
- **Load balancing**：用 ALB/NLB 將流量分散到多個 target，並將 TLS termination 等連接層工作由 backend 分擔。
- **Protocol selection**：按每次通訊嘅可靠性、延遲、吞吐需求選 HTTP/2、HTTP/3、gRPC、WebSocket 或 TCP，而唔係全部預設同一種。

### Edge Delivery and Caching
- **CloudFront and Global Accelerator**：對全球用戶用 edge caching 同 anycast 入口縮短路徑、減少 origin 負載。
- **Transit Gateway tuning**：經 TGW 嘅路徑要留意 hop、MTU、AZ 間流量同 appliance 檢查延遲，按量測調校。

### Measure and Tune Network Configuration
- **Network telemetry**：收集 VPC Flow Logs、Network Monitor／latency metrics、load balancer metrics 等。
- **Tune from metrics**：用數據區分網絡問題同應用問題，按實際流量調校而唔係盲目 overprovision。

## 3. 架構設計要點

- **唔好照搬 on-prem 假設**：雲端網絡係 software-defined，拓撲同路由應按量測需求設計，唔好複製固定硬件網絡習慣。
- **每個採用嘅 feature 都要證明有效**：新 networking feature 要用測試證實改善，而唔係因為名氣或習慣而加。
- **縮短用戶到資料嘅路徑**：edge caching、Regional placement、Global Accelerator 比單純加大 origin 更能改善全球延遲。
- **Protocol 同負載特性要匹配**：低延遲即時通訊、串流、批次各自適合唔同 protocol；TLS 終止同連線管理盡量前置。
- **持續分離瓶頸**：網絡層 telemetry 要同應用 tracing 關聯，避免將應用慢誤判為網絡問題。

## 4. 落地檢查表

- [ ] 每個 workload 有文件化網絡需求（latency、bandwidth、jitter、protocol）。
- [ ] 已按需求選擇 Direct Connect／VPN 同 load balancer 設定，並測試 failover。
- [ ] 對全球用戶使用 CloudFront／Global Accelerator，資源放近資料同用戶。
- [ ] Protocol 選擇有理由，並確認 client/server 支援。
- [ ] 已收集網絡 telemetry 並定期檢視、調校配置。
