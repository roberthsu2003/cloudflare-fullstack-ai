# 單元 14 用 Workflows 建立報價審核（進階） · 參考成品

等待主管核准後才繼續的報價流程。複製整個 code 資料夾到新的 sample-coffee 目錄。依[操作清單](../../../共用資源/操作.md)補齊截至本單元的設定，再依序執行。

```sh
npm install
npx wrangler d1 migrations apply coffee-db --local
npx wrangler dev --test-scheduled
```
