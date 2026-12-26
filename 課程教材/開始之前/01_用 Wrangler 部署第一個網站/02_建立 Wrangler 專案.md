[課程總覽](../../README.md) › [單元 01 用 Wrangler 部署第一個網站](./README.md) › 02 建立 Wrangler 專案

# 02 建立 Wrangler 專案

**本章導覽** ｜ [先看工作情境](#area-1) ｜ [動手做｜建立 Wrangler 專案](#area-2) ｜ [核對與修改](#area-3)

<a id="area-1"></a>

## 先看工作情境

公司需要一個能傳給客戶的網址。Wrangler 是連接本機專案與 Cloudflare 的命令列工具。

<a id="area-2"></a>

## 動手做｜建立 Wrangler 專案

1. 在編輯工具開啟 sample-coffee，先對照上一步的結果。不捲動就能知道公司在賣什麼及如何聯絡。
2. 在 sample-coffee 開啟終端機，逐行執行。第一行建立專案資料，第二行安裝工具，第三行應看到 4.176.0。

```sh
npm init -y
npm install --save-dev --save-exact wrangler@4.176.0
npx wrangler --version
```

接下來要請 AI 工具完成以下工作。建立 wrangler.jsonc，名稱 sample-coffee，assets.directory 設為 ./public。建立 public/index.html 與 site.css，顯示範例咖啡、晨光及聯絡信箱。
3. 把下方提示貼到 AI 工具，先檢查計畫。

```text
範例咖啡遇到的問題是「公司需要一個能傳給客戶的網址」。
我已在 sample-coffee 安裝 Wrangler。
建立 wrangler.jsonc，名稱 sample-coffee，assets.directory 設為 ./public。
建立 public/index.html 與 site.css，顯示範例咖啡、晨光及聯絡信箱。

預期結果如下。
專案根目錄有 package-lock.json，public 裡只有公開網頁與樣式。

請先列出做法與影響範圍，等我確認才修改本機檔案。

帳號、終端機、機密、雲端寫入與部署由我操作。
```

4. 確認做法符合上面的資料範圍，再回覆「照確認的做法修改本機檔案」。帳號與設定由你自己操作。
<a id="area-3"></a>

## 核對與修改

專案根目錄有 package-lock.json，public 裡只有公開網頁與樣式。

若結果不同，先記錄操作位置與訊息，遮住信箱及機密再回報。

```text
我正在測試「建立 Wrangler 專案」。
專案根目錄有 package-lock.json，public 裡只有公開網頁與樣式。

我做的操作及實際結果是〔換成你的觀察〕。

請先判斷問題在哪一步，提出最小修正和重測方法。
```

用下面的提示提出一次修改，確認後重做相同核對。

```text
請在保留原有成果的前提下，為每頁設定繁體中文與手機顯示比例。

先說明變更，確認後只改本機檔案。
```

**換你試試**　如果換一位同事操作「建立 Wrangler 專案」，哪一步最容易看錯？用自己的話請 AI 工具加一個提示，再確認原本結果仍成立。

[⬅️ 上一章](./01_網頁如何送到瀏覽器.md) ｜ [下一章 ➔](./03_在本機開啟網頁.md)
