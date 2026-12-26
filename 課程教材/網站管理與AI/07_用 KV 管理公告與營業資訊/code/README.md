# 單元 07 用 KV 管理公告與營業資訊 · 參考成品

不用重新部署就能更換網站公告。複製整個 code 資料夾到新的 sample-coffee 目錄。依[操作清單](../../../共用資源/操作.md)補齊截至本單元的設定，再依序執行。

```sh
npm install
npx wrangler d1 migrations apply coffee-db --local
npx wrangler dev
```
