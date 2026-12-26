## 1. 對應框架範圍

**REL07：How do you design your workload to adapt to changes in demand?**  
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/rel07.html

呢個能力講點樣令 workload 隨需求變化調整資源：以自動化取得同縮放資源、在偵測到 component impairment 時自動補回容量、按健康需求增長加資源，並用貼近 production 的 load test 驗證真正 breaking point。對應 REL07-BP01 至 REL07-BP04。

## 2. 圖解導讀

### ① 自動化供應
- 用 **CloudFormation 或 CDK** 等 Infrastructure as Code 定義環境，並經 CI/CD pipeline 部署；每次環境重建結果一致，減少 drift。
- 用 golden AMI 或 immutable template 統一 instance 內容，避免人手 configuration 差異。
- 做 capacity 同 quota planning，確保 scaling 時有足夠配额同可用容量。

### ② 需求與健康驅動伸縮
- 選擇真正反映 demand 的 metric，而且可以雙向運作，scale out 同 scale in 都要有意義；只用 memory utilization 可能只會單向膨脹。
- 用 **EC2 Auto Scaling** 或 **EKS Karpenter** 配合 target tracking，並預留 burst headroom；scaling 需要時間，唔好將 target set 到接近 100% 使用率。
- 用 warm pool 或 pre-scaled headroom 縮短新資源上線時間。
- Health check 要驗證 component 真正服務得到 request，而唔止 process 仍在監聽；偵測到 impairment 時自動替換資源。
- 對 latency 同 saturation 設 alarm，及早觸發 scaling 或替換。

### ③ 壓力驗證
- 在貼近 production scale 的環境做 load test，覆蓋 peak、spike 同 stress 情境，找出 breaking point。
- 測試要對照明確 performance target，得出 pass/fail 結論；產品或架構改動、需求增長後要重測，否則舊證據會過期。

## 3. 架構設計要點

- **Scaling metric 要雙向**：metric 必須隨需求升降而改變；選錯 metric 會造成只 scale out 唔 scale in，成本失控或反覆震盪。
- **Headroom 換穩定性**：scaling 有延遲，target 要留 burst 空間；代價係平均利用率較低，但 spike 時唔會先耗盡現有容量。
- **健康檢查要夠深**：只檢查 port listening 會將「聽得到但服務唔到」的 impaired component 當成健康，流量繼續打入去。
- **Immutable provisioning**：IaC 同 golden image 確保重建一致，減少環境漂移；代價係 build pipeline 同 image 管理成本。
- **Load test 要持續**：上線前測一次唔夠，quota 同 breaking point 會隨需求上升而改變；測試環境規模唔夠會得出錯誤信心。

## 4. 落地檢查表

- [ ] 所有基礎設施用 IaC 同 pipeline 部署，環境重建一致。
- [ ] Scaling policy 以雙向 demand metric 為基礎，並有足夠 burst headroom。
- [ ] Health check 驗證實際服務能力，impairment 會自動替換資源。
- [ ] 有 production-scale load test，覆蓋 peak、spike、stress 情境。
- [ ] 需求或架構改變後會重測 breaking point 並更新 quota。
