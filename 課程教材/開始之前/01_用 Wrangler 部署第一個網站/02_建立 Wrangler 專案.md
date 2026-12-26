[課程總覽](../../README.md) › [單元 01 用 Wrangler 部署第一個網站](./README.md) › 02 建立 Wrangler 專案

# 02 建立 Wrangler 專案

**本章導覽** ｜ [先確認終端機的位置](#area-1) ｜ [動手做｜安裝這個網站專用的 Wrangler](#area-2) ｜ [動手做｜請 AI 工具建立名片](#area-3) ｜ [核對檔案與提出修改](#area-4)

<a id="area-1"></a>

## 先確認終端機的位置

你會沿用單元 00 的 `sample-coffee`。Wrangler 是 Cloudflare 提供的命令列工具，負責在電腦上預覽網站，也能在你確認後發布網站。

1. 用編輯工具開啟 `sample-coffee`，確認檔案清單中看得到 `需求.md`。
2. 在這個資料夾開啟新的終端機（Terminal）。依使用的系統執行下表其中一行。

| 使用環境 | 列出檔案的指令 |
|---|---|
| Windows 命令提示字元或 PowerShell | `dir` |
| macOS 或 Linux | `ls` |

如果結果沒有 `需求.md`，請先重新開啟正確的資料夾。若已有 `package.json`，可能已經初始化過，請先核對內容，別重複初始化。

<a id="area-2"></a>

## 動手做｜安裝這個網站專用的 Wrangler

以下指令由你逐行執行。每行完成、游標回來後，再執行下一行。

```sh
npm init -y
npm install --save-dev --save-exact wrangler@4.176.0
npx wrangler --version
```

| 執行後 | 你應該看到 |
|---|---|
| 第一行 | 出現 `package.json`，記錄專案名稱與使用的套件。 |
| 第二行 | 出現 `node_modules` 和 `package-lock.json`，分別存放已下載的套件與版本紀錄。 |
| 第三行 | 終端機顯示版本號 `4.176.0`，前後可能還有其他提示。 |

指定版本讓大家沿用相同的工具。若第三行詢問是否另外下載 Wrangler，先取消，核對第二行有沒有失敗，以及目前資料夾是否正確。

<a id="area-3"></a>

## 動手做｜請 AI 工具建立名片

把下方提示貼到能編輯這個資料夾的人工智慧（AI）工具。

```text
請先閱讀 sample-coffee 裡的需求.md。
我已在這個專案安裝 Wrangler，請規劃一頁公司名片。
請在根目錄建立 wrangler.jsonc，名稱使用 sample-coffee。
設定 compatibility_date 為今天，assets.directory 指向 ./public。
使用 Workers 的 Static Assets，不另建 Pages 專案。
在 public/index.html 顯示公司名、豆款、焙度、價格和完整信箱。
樣式放在 public/site.css，手機直向不用左右捲動。
請讓畫面使用繁體中文，網頁標題為「範例咖啡 · 首頁」。
請在 .gitignore 排除 node_modules/、.wrangler/ 與 .dev.vars*。
保留需求.md 與套件設定，先列出預計改動的檔案。
等我確認再建立檔案，不執行終端機指令或部署。
```

1. 確認清單中只有首頁與樣式表會放進 `public`。若包含需求文件或整個專案，請先要求工具改正。
2. 回覆「確認，請依計畫建立檔案」，完成後展開檔案清單。
3. 確認 `wrangler.jsonc` 和 `package.json` 在同一層。開啟 `public/index.html`，用搜尋功能找 `hello@example.com`。

<a id="area-4"></a>

## 核對檔案與提出修改

如果找不到信箱，請先描述你看到的狀況。

```text
我在 public/index.html 搜尋 hello@example.com，找不到這段文字。
請對照需求.md，先告訴我目前信箱放在哪裡。
等我確認再修正，保留其他資料。
```

確認資料完整後，請工具再調整一次。

```text
請把聯絡信箱獨立放在價格下方，前面加上「採購聯絡」。
先說明要改哪個檔案，等我確認再改。
```

同意後再搜尋「採購聯絡」。下一章會在瀏覽器裡確認實際位置。

**換你試試**　如果同事打算把整個 `sample-coffee` 設成公開目錄，你會請他改成哪個資料夾？

[⬅️ 上一章](./01_網頁如何送到瀏覽器.md) ｜ [下一章 ➔](./03_在本機開啟網頁.md)
