## 1. 對應框架範圍

**FND05: How do you detect, respond to, and remediate security threats and compliance violations?**（Security and compliance）
官方連結：https://docs.aws.amazon.com/wellarchitected/latest/framework/fnd05.html

本題建立 preventive、proactive、detective、reactive 兼備嘅安全基礎，涵蓋 shift-left compliance、emergency access、審計日誌、標準化 log 位置、auditable inventory、threat detection、漏洞修補、事故調查工具、forensics 同集中加密金鑰管理（FND05-BP01 至 BP11）。

## 2. 圖解導讀

### Preventive and Proactive Controls
- **Shift-left compliance**：將規則寫成 code，喺 pipeline（IaC scan、CI 檢查）、provisioning（CloudFormation hooks、Config rules）層面攔截，令非合規資源盡量未建立已被阻止。
- **Emergency access**：獨立於主要 identity provider 嘅 break-glass 機制，定期演練並嚴密監控使用。
- **Encryption and key standards**：由中央 KMS、Secrets Manager、ACM 管金鑰、secret 同憑證，定義 owner、rotation 同 cross-account 分享模式。

### Detective Logging and Detection
- **Organization CloudTrail**：所有帳戶嘅 API 操作寫入中央、不可變嘅 log archive（S3 Object Lock、獨立權限）。
- **Standard log destinations**：logs、traces、metrics 有標準化、集中擁有嘅目的地，方便關聯分析同合規舉證。
- **Auditable inventory**：用 Config 保留資源配置歷史，支持 point-in-time 重建。
- **GuardDuty and Security Hub**：組織層 threat detection 同 finding 聚合標準化，集中優先排序。
- **Inspector**：持續掃描 EC2、ECR、Lambda 等漏洞同軟件清單，配合 patching 流程。

### Response and Remediation
- **Automated remediation**：對已知、低風險偏差用 EventBridge + SSM Automation／Lambda 自動修復（例如公開 S3 bucket、偏離 baseline 嘅設定）。
- **Prioritized response workflow**：所有 findings 有 owner、優先級同處理流程，唔會只係一堆無人理嘅 alerts。

### Investigation and Forensics
- **Dedicated security tooling account**：SecOps 工具同 workload 帳戶隔離，事前準備好（唔好等事故發生才砌）。
- **Forensic account**：隔離嘅 forensics 帳戶用嚟保存同分析 evidence，配合事前訓練好嘅流程。

## 3. 架構設計要點

- **控制盡量左移**：越早攔截成本越低；provisioning-time 同 pipeline controls 比事後掃描更有效，但保留 detective 控制作後盾。
- **集中且不可變嘅 log archive**：用獨立 security/log archive 帳戶 + Object Lock + least privilege，確保攻擊者難以刪改證據。
- **安全工具帳戶同 workload 分離**：dedicated tooling / forensic accounts 避免 workload 權限或 compromise 影響調查。
- **Emergency access 唔可以同主要 IdP 綁埋**：否則 IdP 故障時管理員一齊鎖死。
- **金鑰集中管理**：central KMS key policy、cross-account grant 同 rotation 標準化，workload 唔使自建金鑰流程。

## 4. 落地檢查表

- [ ] Compliance rules 已 codify 並喺 pipeline 同 provisioning 層執行，非合規資源被阻止或標記。
- [ ] Organization CloudTrail 同標準 log destinations 已集中到受保護帳戶，具不可變保留。
- [ ] GuardDuty、Security Hub、Inspector findings 有 owner、優先級同自動／人手 remediation 流程。
- [ ] Emergency access 獨立於主要 IdP，已演練並有使用 alarm。
- [ ] Security tooling account、forensic account、中央 KMS 同輪換標準已就緒。
