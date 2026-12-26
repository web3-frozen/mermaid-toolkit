## 1. 對應框架範圍

Security Pillar — **SEC01: How do you securely operate your workload?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01.html

本題涵蓋工作負載安全營運的組織級基礎：以帳戶隔離工作負載、定義並持續驗證控制目標、縮減安全管理範圍、以程式碼自動化標準控制、建立 threat model，以及持續跟進新威脅與服務能力。具體的 identity、network、data protection 與 detection 控制分別由 SEC02–SEC11 展開。

## 2. 圖解導讀

### ① Account & Shared Security Foundation
- **AWS Control Tower Landing Zone** 建立一致的 multi-account 基礎，依 OU 區分環境、工作負載與安全職責（SEC01-BP01）。
- **Separate Workload Accounts** 以帳戶作為隔離邊界，降低單一設定錯誤或未授權存取的 blast radius。
- **SCP / RCP** 是 preventive guardrails，於組織層限制可用服務、區域與資源分享。
- **Log Archive / Security Tooling accounts** 集中保存日誌與安全 findings，workload 管理員不應擁有刪改權限（SEC01-BP04）。

### ② Control Objectives & Threat Modeling
- **Control Objectives** 由合規義務、組織政策與工作負載 threat model 推導，而非只憑個人經驗（SEC01-BP02、SEC01-BP06）。
- **AWS Config、Audit Manager、Security Hub** 持續驗證控制是否真正生效，並產出可審計的 **Compliance Evidence**（SEC01-BP02）。
- **Threat Model per Workload** 在設計階段辨識信任邊界、資料流與攻擊路徑，將 mitigations 排序後回饋到控制與 IaC。

### ③ Shared Capabilities & Automation
- **Central Logging / Identity / Detection / Network Inspection** 將共通能力集中建置一次，由所有工作負載繼承，減少重複建置與不一致（SEC01-BP04）。
- **IaC Pipeline** 把標準安全控制（SCP、Config rules、logging、detection）以程式碼自動部署到每個新帳戶與工作負載（SEC01-BP05）。
- **Workload Team** 只需專注工作負載特有的控制與風險，其餘沿用共享能力。
- **Threat & Service Watch** 持續追蹤 AWS 安全公告、服務藍圖與新功能，透過可重複的評估機制試點並納入標準控制（SEC01-BP03、SEC01-BP07）。

## 3. 架構設計要點

- **預防與偵測並重**：以 SCP/RCP、Control Tower 與 IaC 標準控制降低暴露面，同時用 Config、Audit Manager、Security Hub 持續驗證控制有效性，避免「文件有寫、環境未生效」。
- **集中治理、分散擁有**：帳戶結構、日誌、identity、detection 與網路檢查集中化；工作負載團隊保留應用層與工作負載特有控制的 ownership。
- **標準控制即程式碼**：將 landing zone、guardrails、logging baseline 放入版本控制與 pipeline，新帳戶以固定流程 vending，減少人手漂移。
- **Threat model 要活著**：把 threat model 當作架構產物，隨功能、資料流與外部整合變更而更新，並直接對應到 backlog 中的 mitigation。
- **優先採用 managed services 與共享能力**：把 undifferentiated heavy lifting 交給 AWS，團隊把安全投資集中在真正獨特的工作負載風險。
- **建立新服務評估機制**：不要把試用新服務變成個人偶發行為，應有安全審查、試點、成本與合規評估後再標準化推廣。

## 4. 落地檢查表

- [ ] 每個工作負載與環境使用獨立 AWS 帳戶，並由 Control Tower / Organizations OU 管理。
- [ ] SCP、RCP 與 Config conformance packs 已按控制目標設定，並有持續驗證與例外處理流程。
- [ ] 新帳戶與新工作負載透過 IaC pipeline 自動繼承 logging、identity、detection 標準控制。
- [ ] 每個高風險工作負載都有在設計階段建立、隨變更更新的 threat model 與排序後的 mitigation。
- [ ] 有明確流程定期追蹤安全威脅與 AWS 新服務，並決定是否納入組織標準控制。
