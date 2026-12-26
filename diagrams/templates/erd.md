## 1. 這張圖回答什麼問題

ERD（Entity Relationship Diagram）用實體、屬性與 cardinality 表達**資料模型**：  
Customer、Order、OrderItem、Payment、Product 之間的關聯與 key。

適合 database design review、API contract 討論、以及資料遷移/整合規劃前。

## 2. 圖解導讀

- **CUSTOMER ||--o{ ORDER**：一個 customer 可下多張 order；order 必須屬於一個 customer。
- **ORDER ||--|{ ORDER_ITEM**：一張 order 至少有一個 line item。
- **ORDER ||--o{ PAYMENT**：一張 order 可以有多筆 payment attempts（例如失敗後重試）。
- **PRODUCT ||--o{ ORDER_ITEM**：product 被多個 order item 引用。
- 屬性中的 `PK` / `FK` / `UK` 標示 primary key、foreign key、unique key；`timestamptz`、`numeric` 表達資料型別與金額精度需求。

## 3. 設計決策與取捨

- **金額用 numeric 不用 float**：避免 floating point 誤差；currency/rounding 規則要另外約定。
- **OrderItem 保存 unit_price**：product 價格會變，歷史訂單需要當時成交價 snapshot。
- **Payment 與 Order 分開**：支援多次付款嘗試、退款與 provider 對帳。
- **PII 欄位（email/name）要分類**：標示敏感級別、masking、retention；不應出現在公開報告。
- **ERD 不畫所有 audit/technical columns**：保持核心 domain model 可讀，技術欄位在 schema migration 文件維護。

## 4. 套用到你的環境

1. 從 bounded context / aggregate 出發，先定義 entity 與 identity（UUID 或 business key）。
2. 明確標示 cardinality 與 optionality（例如 order item 是否可為空）。
3. 為每個 FK 決定 on-delete 行為與 index 策略。
4. 配合資料分類、備份/retention 及 GDPR/私隱要求，另加 data dictionary。
