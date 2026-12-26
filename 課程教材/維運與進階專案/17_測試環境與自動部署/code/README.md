# 單元 17 測試環境與自動部署（進階） · 參考成品

測試與正式網站分開，推送程式後自動部署。複製整個 code 資料夾到新的 sample-coffee 目錄。依[操作清單](../../../共用資源/操作.md)補齊截至本單元的設定，再依序執行。

```sh
npm install
npx wrangler d1 migrations apply coffee-db --local
npx wrangler dev --test-scheduled
```
