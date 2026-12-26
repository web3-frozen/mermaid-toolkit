## 1. 對應框架範圍

Security Pillar — **SEC10: How do you anticipate, respond to, and recover from security incidents?**  
官方文件：https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html

本題涵蓋工作負載團隊負責的事件應變實務：預先確認應變人員與外部資源、制定事件管理計畫與情境 playbooks、定期演練模擬，以及從事件中學習。緊急存取、集中安全工具與 forensic 環境等基礎能力由組織層（Well-Architected Foundations）建立，不應由每個工作負載各自重建。

## 2. 圖解導讀

### ① Prepare People, Plans & Foundations
- **Responders & External Resources** 預先定義角色、聯絡方式、escalation 路徑，以及法務、公關、外部鑑識或 AWS Support 等資源（SEC10-BP01）。
- **Incident Management Plan** 定義嚴重程度分級、溝通節奏、決策權限與協調方式（SEC10-BP02）。
- **Scenario Playbooks** 針對常見情境（憑證外洩、資料暴露、勒索軟體、DDoS 等）撰寫並實測逐步程序（SEC10-BP03）。
- **Emergency Access** 提供在正常身分路徑失效時仍可使用的 break-glass 存取，並受嚴格監控。
- **Forensic Environment** 在隔離帳戶準備鑑識工具與環境，避免事件發生時才臨時建置。

### ② Detect, Contain, Eradicate & Recover
- **Findings & Alerts** 來自 GuardDuty、Security Hub、日誌與告警路由，任何 finding 都應有對應 playbook（SEC10-BP03）。
- **Triage & Classification** 快速判斷嚴重度、影響範圍與是否升級應變。
- **Activate Response Team** 指派事件負責人、建立溝通管道並啟動計畫。
- **Containment** 依 playbook 隔離受影響資源、撤銷憑證或限制帳戶，阻止擴散。
- **Evidence Preservation** 在修復前保留 snapshot、日誌與系統狀態，並存放於隔離位置。
- **Eradicate Root Cause / Recover** 修補或重建受影響資源，從不可變備份還原並驗證復原品質。

### ③ Simulate & Learn
- **Simulations** 以 tabletop、game day 或功能演練定期測試計畫、playbooks、緊急存取與工具（SEC10-BP04）。
- **Post-Incident Review** 以 blameless 方式檢討根因、偵測與應變落差（SEC10-BP05）。
- **Update Plans & Controls** 將檢討行動項目追蹤至完成，回饋更新計畫、playbooks 與預防/偵測控制（SEC10-BP05）。

## 3. 架構設計要點

- **應變速度與證據保存的取捨**：隔離與撤銷憑證要快，但必須先確保關鍵日誌與 snapshot 不會遺失；可先以自動化保護證據再執行修復。
- **從 foundation 取得能力**：break-glass、forensic 環境與集中日誌屬組織基礎能力，工作負載團隊透過演練確認可用，而非各自複製一套。
- **Playbook 對應到實際 findings**：每個偵測工具產生的 finding 類型都應有清楚處理步驟，避免告警被忽略。
- **演練常態化**：未經測試的計畫在真實事件中往往失效；定期模擬可提前暴露權限、工具與溝通缺口。
- **學習要閉環**：事後檢討若沒有追蹤改善項目並更新控制，同類弱點會重複造成事件。

## 4. 落地檢查表

- [ ] 應變人員、角色、聯絡方式、escalation 與外部資源已文件化並定期更新。
- [ ] 事件管理計畫與各情境 playbooks 已建立，且涵蓋偵測工具會產生的 finding 類型。
- [ ] 已可使用組織提供的 emergency access、安全工具與隔離 forensic 環境。
- [ ] 定期執行 tabletop 與功能演練，測試計畫、playbooks、存取與工具。
- [ ] 每次事件與演練都有 blameless review，行動項目有負責人、期限並回饋至控制改善。
