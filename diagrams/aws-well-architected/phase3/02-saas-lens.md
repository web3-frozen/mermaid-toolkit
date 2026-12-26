## 1. 對應 Lens 範圍

**SaaS Lens** 聚焦多租戶（multi-tenant）SaaS 架構：tenant onboarding、隔離模型（pool/bridge/silo）、tiering、noisy neighbor、metering/billing、per-tenant observability 和 SaaS operations。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/

## 2. 圖解導讀

- **① SaaS Control Plane**：tenant signup/onboarding、identity/SSO、tenant registry/config/tier、metering/billing。Control plane 管理「邊個 tenant 存在、用咩 tier、有咩 config」，同 application plane 分離。
- **② Application Plane**：Route 53/CloudFront/WAF 按 tenant routing；API Gateway 驗證 JWT tenant claim；EKS/ECS/Lambda 提供 pooled 或 siloed compute；EventBridge/SQS 處理 async tenant workflows。
- **③ Tenant Isolation & Data**：常見三種模型：
  - **Pool**：共享 DB/table，用 `tenant_id` + row-level security；成本低但隔離要靠程式與 policy 嚴格執行。
  - **Bridge**：共享 compute、per-tenant DB/shard；隔離與成本平衡。
  - **Silo**：每 tenant 專屬 stack/account/KMS key；隔離最高、成本最高。
  資料層（DynamoDB/Aurora/S3）要選分區策略和 per-tenant encryption key。
- **④ SaaS Operations**：tiering、per-tenant quota/throttling、cell-based isolation 防 noisy neighbor；按 tier 做 staged rollout；tenant-aware metrics/logs/traces 同 per-tenant SLO；定期做 tenant isolation tests 和 audit。

## 3. 架構設計要點

- **Tenant context 要貫穿所有層**：request 入面 tenant ID 要由 JWT/control plane 驗證，不能只靠 client 傳參；DB query、cache key、log、metric、queue message 都要帶 tenant context。
- **Isolation model 按 tier/法規選**：唔使所有 tenant 都用同一 model；例如 enterprise tier 用 bridge/silo，long-tail 用 pool。
- **Noisy neighbor 控制**：API throttle、queue fair-share、concurrency limit、per-tenant rate limit；嚴重 tenant 可隔離到 dedicated cell。
- **Deployment 風險按 tier 控管**：先試內部 tenant / canary tier，再推到全部 production tenant；有 feature flag 和 rollback。
- **Onboarding 要自動化**：tenant provisioning 用 IaC/workflow（Step Functions + Control Plane API），確保每次建立一致。

## 4. 落地檢查表

1. Control plane 與 application plane 分離，tenant onboarding/provisioning 可自動化及審計。
2. 已選定 pool/bridge/silo 策略，並有 isolation test 驗證 tenant A 不能讀 tenant B 資料。
3. Per-tenant quota、throttle、SLO、metrics/logs/traces 已實施。
4. 有 tier-aware deployment、feature flag、rollback 和 tenant-aware incident response。
5. Metering/billing 與 control plane 一致，並支援 showback/chargeback。
