# Lucy — CV

個人履歷網站，純 HTML + CSS，無框架。Editorial 雜誌風、純黑白配色。

## 本地預覽

```bash
cd ~/Desktop/lucy-cv
python3 -m http.server 8000
```

瀏覽器打開 <http://localhost:8000>。

或直接在 Finder 雙擊 `index.html` 也可以。

## 結構

```
lucy-cv/
├── index.html   # 全部內容（6 個編號區塊 + 封面 + 版權頁）
├── style.css    # 樣式
└── README.md
```

區塊：

1. Cover（封面）
2. 01 — Profile
3. 02 — Stack
4. 03 — Now（現職）
5. 04 — Currently focused on
6. 05 — Notes from the field
7. 06 — Correspondence（聯絡方式）
8. Colophon（版權頁）

## 部署到 GitHub Pages

### 步驟

1. 在 GitHub 建立 repo（這份專案用 `lucy-cv`，網址會是 `https://tzutingchen99.github.io/lucy-cv/`）。

   若想成為個人首頁（根網域 `tzutingchen99.github.io/`），repo 名要叫 `tzutingchen99.github.io`。

2. 推上去：

   ```bash
   cd ~/Desktop/lucy-cv
   git add .
   git commit -m "init: editorial CV"
   git remote add origin git@github.com:tzutingchen99/lucy-cv.git
   git push -u origin main
   ```

3. 到 GitHub repo 的 **Settings → Pages**：

   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
   - Save

4. 等 1–2 分鐘，網站會在 `https://tzutingchen99.github.io/lucy-cv/` 上線。

### 自訂網域（可選）

如果你有自己的 domain（例如 `lucy.dev`）：

1. 在 repo 根目錄加一個 `CNAME` 檔，內容只有一行：

   ```
   lucy.dev
   ```

2. 在 DNS 設 `CNAME` 指到 `tzutingchen99.github.io`。
3. GitHub Pages 設定頁勾選 **Enforce HTTPS**。

## 客製化

- **文案**：直接改 `index.html`。每個 `<section class="chapter">` 是一個區塊。
- **顏色 / 字體**：改 `style.css` 最上面的 `:root` CSS 變數。
- **加區塊**：複製一份既有的 `<section class="chapter">`，把 `id` 跟 `chapter__num`（編號）換掉，前後加 `<hr class="divider" />`。
- **印成 PDF**：瀏覽器 ⌘+P → 儲存為 PDF。樣式有 `@media print` 規則會自動處理。
