## 1. 對應 Lens 範圍

**Container Build Lens** 聚焦 container image 的設計與 build 流程：安全、可重現、最小化 attack surface、supply chain 驗證，以及 build 後 runtime 的生命週期管理。

官方文件：https://docs.aws.amazon.com/wellarchitected/latest/container-build-lens/

## 2. 圖解導讀

- **① Source & Build Definition**：Git repo 放 Dockerfile/application code；使用 approved minimal base image（distroless、Alpine、UBI minimal）；multi-stage build、non-root user、pin base image digest。
- **② Secure Build Pipeline**：CI runner/CodeBuild 在隔離環境 build；unit test、SAST、secret scan；生成 SBOM；image scan（Trivy/Inspector）並對 critical vulnerabilities fail build。
- **③ Supply Chain & Registry**：image signing/attestation（cosign/SLSA）；push 到 ECR 使用 immutable tags + digest；cross-region replication / pull-through cache；admission control（Kyverno/OPA）只允許已簽名/已掃描 image。
- **④ Runtime & Lifecycle**：EKS/ECS/Fargate 以 digest 部署；read-only rootfs、drop ALL capabilities、seccomp、non-root；runtime 持續掃描漏洞和 drift；定期 rebuild base image/patch，然後自動更新 digest。

## 3. 架構設計要點

- **Build once, deploy everywhere**：一次 build 產生 immutable artifact；環境差異用 config/env 處理，唔好每個環境重新 build 不同 image。
- **Minimal image**：只裝 runtime 需要嘅 package；multi-stage 減少 build tools；避免 `latest` tag。
- **Provenance & SBOM**：保存 image digest、source commit、build pipeline、SBOM、簽名；出事時可追溯。
- **Patch 節奏**：base image 更新後重新 build + scan + 部署；喺 CI 加 schedule 或 Renovate。
- **不要特權 container**：避免 `--privileged`、hostPath、docker socket；CPU/memory limits、read-only filesystem。

## 4. 落地檢查表

1. 所有 Dockerfile 使用最小 base image、multi-stage、non-root、pin digest 和 `.dockerignore`。
2. CI pipeline 有 test、SAST、secret scan、SBOM、image scan gate。
3. 所有 image 有簽名/attestation，ECR tag immutable，部署以 digest pin。
4. Runtime 有 admission control、read-only rootfs、capabilities drop、resource limits。
5. 有定期 rebuild/patch base image 和 runtime vulnerability 監控流程。
