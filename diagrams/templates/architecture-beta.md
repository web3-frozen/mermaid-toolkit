## 1. 這張圖回答什麼問題

Mermaid `architecture-beta` 是較新的雲端拓撲語法：用 `group` 與 `service` 表達網路/平台/資料群組，適合畫**高階 service topology**，比 flowchart 更接近架構方塊圖。

## 2. 圖解導讀

- **group edge / platform / data**：三個信任與部署邊界（Edge Network、Platform、Data Layer）。
- **service users（internet icon）**：外部使用者入口。
- **service waf（server icon）**：WAF / CDN 邊緣防護。
- **service api / worker（server icon）**：平台層的同步 API 與非同步 worker。
- **service cache / db（database icon）**：資料層快取與關聯式資料庫。
- **service bucket（disk icon）**：物件儲存 / blob。
- 連線用方向語法 `users:R -- L:waf` 表示端口對端口（R=右、L=左、T=上、B=下）。

## 3. 設計決策與取捨

- **語法簡單、版面控制有限**：`architecture-beta` 唔支援 flowchart 咁多樣式與自訂 routing；如果要用顏色說明風險等級或複雜 legend，flowchart 會更靈活。
- **Icon 名稱可用內建 cloud/server/database/disk/internet**；不同 Mermaid 版本或 renderer（mmdc vs Kroki）支援的 icon pack 可能略有差異，交付前要在目標 renderer 驗證。
- **群組比節點更重要**：先用 group 表達 edge/platform/data 邊界，再放 service；唔好把每個 microservice 都塞進去。
- **方向 syntax 可能因版本而變**：升級 Mermaid 後應重跑 CI validation。

## 4. 套用到你的環境

1. 先界定 3–5 個 group（例如 region / VPC / cluster / data zone）。
2. 每個 group 放核心 service，保持每個 group 少於 8 個節點。
3. 只畫主要流量路徑（users → edge → app → data）；管理流量、監控、備份另外用文字或第二張圖。
4. 如果評審需要精確標示 protocol、security control 或 numbered flow，改用 flowchart 或 C4。
