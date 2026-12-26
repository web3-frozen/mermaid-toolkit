## 1. 對應框架範圍

Security Pillar — **SEC06: How do you protect your compute resources?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec06.html

本題涵蓋運算資源防護：從強化映像與軟體完整性建立安全基線、持續找出並依風險修補漏洞、減少手動管理與互動式登入，以及自動化掃描、修補與替換。Network、identity 與資料層控制分別屬於其他能力，不在本題範圍。

## 2. 圖解導讀

### ① Secure Baseline & Software Integrity
- **Hardened Images** 以 EC2 Image Builder 等工具從 CIS 或 STIG 基準建立 golden image，只保留工作負載必要套件、服務與 port（SEC06-BP02）。
- **Approved Private Registry** 以 ECR 等私有 registry 存放已審核映像，避免直接拉取未審核的公開映像。
- **Registry Image Scanning** 在推送與部署前掃描映像漏洞，阻擋高風險映像進入環境。
- **SBOM & Dependency Inventory** 追蹤映像與應用程式使用的軟體清單，便於漏洞與供應鏈追溯。
- **Artifact Signing** 使用 AWS Signer 等機制驗證軟體來源與完整性；單靠 hash 只能證明檔案未變，不能證明來源可信（SEC06-BP04）。
- **Runtime Integrity Check** 在啟動或執行期驗證簽章與准入政策，確保只有核准軟體可執行（SEC06-BP04）。

### ② Vulnerability Management
- **Amazon Inspector / GuardDuty** 持續掃描運算資源與容器映像的漏洞，並以 runtime monitoring 偵測執行期威脅（SEC06-BP01）。
- **Risk-Based Prioritization** 依資料敏感度、對外暴露程度與業務影響排序修補，而不是只看 CVSS 分數（SEC06-BP01）。
- **SSM Patch Manager** 自動化修補流程，減少手動遺漏。
- **Immutable Compute** 優先以更新後的映像重建取代原地修補，消除設定漂移並縮短暴露窗口（SEC06-BP02、SEC06-BP05）。

### ③ Access & Automated Operations
- **No Routine SSH / RDP** 關閉對內的管理 port，不把互動式登入當日常運維方式（SEC06-BP03）。
- **SSM Session Manager** 提供具日誌、可限時且經授權的緊急 session，取代長期 SSH key。
- **CI/CD Pipeline** 以自動化流程部署不可變映像，減少人工操作。
- **SSM Automation Runbooks** 自動掃描、修補與替換，同時保留 **manual override** 讓營運人員在需求變更時暫停控制（SEC06-BP05）。
- **Exception Review** 對例外與暫停控制設定到期日並定期檢視，避免例外永久化。

## 3. 架構設計要點

- **不可變替換優先**：對可重建的運算資源，以新映像替換取代原地 patch，降低 drift 與長尾未修補主機；需處理 stateful 元件與替換期間的可用性。
- **來源驗證不只是 hash**：以簽章、provenance 與准入政策確認軟體來源與完整性，避免被竄改但 hash 相符的 artifact 過關。
- **風險導向修補**：根據資料敏感度、暴露面與業務影響排優先順序，把有限修補資源放在真正高風險的資源上。
- **移除常駐互動存取**：以 Session Manager 與自動化取代 SSH/RDP，保留可稽核的緊急通道，降低憑證外洩與人為錯誤。
- **自動化需有煞車**：自動修補與替換要能暫停與覆寫，並為例外設定到期日，避免自動化與正常變更互相打架。

## 4. 落地檢查表

- [ ] 所有運算資源從符合基準的 hardened image 啟動，並透過私有 registry 與簽章驗證來源。
- [ ] 已啟用持續漏洞掃描，修補優先順序反映資料敏感度、暴露程度與業務影響。
- [ ] 已移除例行 SSH/RDP，緊急存取透過具日誌與限時的 Session Manager。
- [ ] 可重建資源預設以不可變替換方式更新，並由 pipeline 自動部署。
- [ ] 掃描、修補、替換與驗證已自動化，具備手動暫停機制且例外有定期覆核。
