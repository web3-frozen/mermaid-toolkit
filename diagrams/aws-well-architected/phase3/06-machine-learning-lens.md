## 1. 對應 Lens 範圍

**Machine Learning Lens** 將六 pillar 應用到 ML workload 生命週期：資料準備、feature engineering、實驗/訓練/調參、model registry、CI/CD/CT、部署、monitoring、security 與 cost optimization。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/

## 2. 圖解導讀

- **① Data & Feature Engineering**：S3 data lake/curated data；Glue/EMR/Athena 做 prep/catalog；SageMaker Feature Store 提供 online/offline features；Ground Truth/labeling + data quality checks。
- **② Train, Tune & Govern**：SageMaker Studio/Experiments；training jobs（GPU、Spot、distributed）；Automatic Model Tuning；Model Registry 做版本、approval status；Clarify 做 bias/explainability。
- **③ CI/CD/CT & Serving**：ML pipeline（CodePipeline/Step Functions）自動化資料驗證、訓練、評估、部署；real-time endpoint（autoscaling、Graviton）、Batch Transform、Serverless Inference。
- **④ Monitor, Secure & Optimize**：Model Monitor 監控 drift、data quality、bias；CloudWatch latency/error/cost alarms；IAM/KMS/VPC endpoints/private networking；FinOps 用 Spot、right-sizing、lifecycle policies。

## 3. 架構設計要點

- **Data lineage & reproducibility**：保存 dataset version、feature definition、training code commit、hyperparameters、model artifact；同一個 model 要能重現。
- **Approval gate**：Model Registry 內 model 要經過 evaluation（accuracy/bias/explainability/security review）才可 deploy；production 用 approval status 控制。
- **CI/CD/CT**：除了 code CI/CD，也要 continuous training（drift/新資料觸發）；同時有 rollback 到上一個 approved model。
- **Monitoring 不只看 infra**：要監控 model quality drift、data drift、bias、prediction distribution；有 shadow/canary deployment。
- **Security & privacy**：training data 分類、去識別化、KMS 加密、private endpoints；避免將 PII 放入 prompt/feature store 或 log。

## 4. 落地檢查表

1. Dataset、feature、model 有 versioning、lineage、ownership；可重現訓練。
2. Model Registry 有 approval gate、evaluation report、rollback model。
3. Pipeline 自動化 data validation、training、evaluation、deployment；有 canary/shadow。
4. 有 model/data drift、bias、latency、cost monitoring 和 alarm。
5. Training/serving 使用最小權限 IAM、KMS 加密、private networking 和 cost controls。
