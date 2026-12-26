[共用資源](README.md) › 主線專案規格

# 範例咖啡主線

以 sample-coffee 為專案資料夾與 Worker 名稱。根目錄保留 AGENTS.md、DESIGN.md、package.json、wrangler.jsonc、worker.js 與 migrations/。public/ 只放頁面、site.css 與 app.js。單元 09 自選品牌另存副本，單元 10 接續咖啡主線。

| 頁面 | 檔名 | 功能 |
|---|---|---|
| / | index.html | 公司名、公告與挑選咖啡豆 |
| /products | products.html | 搜尋與型錄 |
| /about | about.html | 辦公室烘豆服務 |
| /contact | contact.html | hello@example.com、詢問與客服 |
| /admin | admin.html | 管理介面，資料另向 Worker 索取 |

## 主線資料

| 遷移 | 資料表 | 欄位與核對值 |
|---|---|---|
| 0001 | products | id、name、roast、price、active。1 晨光 淺焙 350 及 2 暮色 深焙 400，起初均上架 |
| 0002 | requests | id、nonce、email、message、status、created。buyer@example.com 詢問晨光十包，新件改為已處理 |
| 0003 | sessions | token、expires。只保存憑證摘要 |
| 0004 | audit | actor、action、created。只代表操作請求 |
| 0005 | reports | day、total、done。以台灣日期為準 |
| 0006 | notices | id、state。編號沿用詢問編號 |
| 0007 | limits | slot、n。每小時共用一筆 |

## 應用程式介面（API）

| 方法與路徑 | 誰可用 | 功能 |
|---|---|---|
| GET /api/products | 公開 | q、roast 篩選上架豆款 |
| GET /api/site、/api/news | 公開 | 驗證元件公開識別碼、公告 |
| POST /api/request | 通過驗證的訪客 | email、message、nonce 與驗證結果換詢問編號 |
| POST /api/login | 員工 | 驗證管理密碼 |
| POST /api/admin/ 加上 logout、list、product、status、news、draft、summary | 員工 | 登出、清單、儲存產品、結案、公告、草稿、摘要 |

## 新增服務（進階）

- GET /api/file/ 加產品編號或 catalog 讀取公開檔案。POST /api/admin/upload 由員工寫入。
- POST /api/admin/ 加 report、notices、start、progress、index 為報表、通知、申請報價、進度、重建索引。decision 限主管。
- POST /api/ask 只接受短問題。/api/room/ 與 /api/admin/room/ 後接隨機房間代碼，客服另驗 Access。
- staging 使用 sample-coffee-test，所有資源分離。不要把測試識別碼複製到正式環境。
