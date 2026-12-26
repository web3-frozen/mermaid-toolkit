## 1. 對應 Lens 範圍

**Data Analytics Lens** 針對 analytics workload 的六 pillar 設計：資料攝取、data lake、資料目錄與治理、ETL/real-time processing、warehouse/lakehouse、BI/ML consumption、安全性與成本。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/

## 2. 圖解導讀

- **① Data Sources**：application DB（CDC/DMS）、event/clickstream（Kinesis/MSK）、SaaS/檔案（AppFlow/SFTP/batch）、IoT/logs/partner data。
- **② Ingestion & Processing**：Kinesis Data Firehose 將 stream 寫入 S3；Glue/EMR 做 batch ETL；Managed Flink 做 real-time transform；DataSync/Snow/Transfer Family 處理 batch transfer。
- **③ Governed Data Lake**：S3 raw/landing → curated/trusted zones；Glue Data Catalog + Lake Formation 權限；data quality/lineage 追蹤。
- **④ Analytics, Warehouse & BI**：Athena 對 S3 serverless SQL；Redshift/Redshift Serverless 做 warehouse；QuickSight 做 BI/embedded analytics；SageMaker/Bedrock 消費 curated data 做 ML/GenAI。
- **⑤ Security, Ops & Cost**：KMS、IAM、Macie（敏感資料發現）、VPC endpoints/private subnets；CloudWatch/CloudTrail 監控 job SLA 和 data freshness；S3 lifecycle、partitioning、compression 控制成本。

## 3. 架構設計要點

- **Zone 化 data lake**：raw/curated/consumption 分層，每層有不同權限、retention 和 schema 管理；避免直接查 raw zone。
- **Catalog 與權限集中**：Lake Formation/Glue Catalog 做細粒度 table/column/row 權限；所有存取經審計。
- **Batch vs streaming**：實時需求用 Kinesis/Flink；報表/ML 用 batch/Glue；複雜 pipeline 用 Step Functions/Managed Workflows for Apache Airflow。
- **Schema evolution & data contract**：producer/consumer 約定 schema；用 schema registry/versioning，避免 pipeline 因 upstream 改動而爆。
- **FinOps**：partition pruning、columnar format（Parquet/ORC）、compression、lifecycle tiering；避免重複處理同一份資料。

## 4. 落地檢查表

1. 清楚定義 raw/curated/consumption zone、owner、retention 和權限模型。
2. 所有 dataset 有 catalog entry、classification、data quality checks 和 lineage。
3. Job 有 SLA/data freshness alarm、retry/DLQ、失敗通知及 runbook。
4. Encryption（at rest/in transit）、Macie 敏感資料掃描、private endpoints 已到位。
5. 有成本監控（bytes scanned、storage tier、job runtime）和 partition/compression 標準。
