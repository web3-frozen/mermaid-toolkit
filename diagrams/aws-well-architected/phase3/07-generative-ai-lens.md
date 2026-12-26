## 1. 對應 Lens 範圍

**Generative AI Lens** 針對 GenAI workload 的架構最佳實踐：application integration、model serving、RAG/grounding、prompt/agent orchestration、guardrails、evaluation、observability、security 和 cost。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/

## 2. 圖解導讀

- **① Applications & Front Door**：web/mobile/chat 使用者 → CloudFront/WAF（rate limit、bot control）→ API Gateway/AppSync（auth、tenant context）→ application services（EKS/ECS/Lambda）。
- **② Orchestration & Foundation Models**：prompt orchestration/agents 呼叫 Bedrock（Claude/Titan/Llama）或 SageMaker endpoints（custom/fine-tuned）；Bedrock Guardrails 做 PII redaction、denied topics、contextual grounding checks。
- **③ Grounding & Knowledge (RAG)**：curated content → chunking/embedding → vector store（OpenSearch Serverless/Aurora pgvector）；semantic cache（ElastiCache/DynamoDB）降低成本與延遲。
- **④ Evaluation, Observability & Governance**：Bedrock evaluation/human review；tracing/logging（CloudWatch/OTel）；IAM/KMS/VPC endpoints/private networking/prompt injection 防護；token/cost 控制（quota、model routing、caching）。

## 3. 架構設計要點

- **Guardrails 分層**：input validation（WAF、rate limit、PII redaction）、model guardrails（denied topics/grounding）、output validation；唔可以只靠 system prompt。
- **RAG 資料治理**：source content 要有 classification、access control 和 freshness；embedding/vector store 要繼承文件權限（permission-aware retrieval）。
- **Prompt injection & tool use**：agent 有 tool/function calling 時要最小權限、allowlist、human approval for high-risk actions；所有 tool call 要 audit。
- **Model routing/caching**：簡單任務用細 model/cheap model，複雜先用大 model；semantic cache、batching 控制成本。
- **Evaluation 自動化**：golden dataset、regression eval、hallucination/toxicity metric；新 prompt/model 上線前跑 evaluation，production 有 canary + fallback。

## 4. 落地檢查表

1. 所有 GenAI 入口有 authn/authz、rate limit、WAF、tenant isolation。
2. Input/output guardrails、PII handling、prompt injection 防護、tool allowlist 已落實。
3. RAG 資料來源、embedding 更新、vector access control、freshness 有 owner 和 monitoring。
4. 有 evaluation pipeline、tracing/logging（唔記敏感 prompt）、cost/token dashboard 和 alarm。
5. 有 model/prompt rollback、quota、incident response 和 human escalation 流程。
