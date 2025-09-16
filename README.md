# 透析相關機器學習文獻分析網站

這是一個靜態網頁專案，展示21篇透析領域機器學習應用的研究文獻。

## 專案特色

- 📚 完整保留所有 Markdown 文獻內容，不做任何刪減
- 🎯 直觀的分頁導航系統，方便瀏覽不同文獻
- 📱 響應式設計，支援桌面和行動裝置
- 🚀 純靜態檔案，易於部署到 GitHub Pages
- ⚡ 快速載入，包含內容快取機制
- 🔍 支援鍵盤快速導航（Alt + 數字鍵）

## 檔案結構

```
├── index.html          # 主頁面
├── styles.css          # 樣式檔案
├── script.js           # JavaScript 功能
├── README.md           # 本說明檔案
├── main.md             # 文獻總覽表格
├── 透析相關機器學習文獻分析進度總結.md
├── 完整文獻連結清單（21篇）.md
└── 文獻1-18：[各篇文獻的詳細內容].md
```

## 部署到 GitHub Pages

### 方法 1：直接上傳檔案

1. 在 GitHub 建立新的 repository
2. 將所有檔案上傳到 repository
3. 在 Settings > Pages 中啟用 GitHub Pages
4. 選擇 "Deploy from a branch" > "main" > "/ (root)"

### 方法 2：使用 Git 命令

```bash
# 初始化 Git repository
git init

# 添加所有檔案
git add .

# 提交變更
git commit -m "Initial commit: 透析相關機器學習文獻分析網站"

# 添加 GitHub repository 作為遠端
git remote add origin https://github.com/your-username/your-repo-name.git

# 推送到 GitHub
git push -u origin main
```

### 方法 3：使用 GitHub Desktop

1. 開啟 GitHub Desktop
2. 選擇 "Add an Existing Repository from your Hard Drive"
3. 選擇專案資料夾
4. Publish repository 到 GitHub
5. 在 GitHub 網站啟用 Pages

## 使用說明

### 導航功能

- **總覽**：顯示文獻分析總表
- **文獻分析**：下拉選單包含18篇詳細文獻
- **進度總結**：研究進度總結
- **文獻連結**：完整的21篇文獻連結清單

### 鍵盤快捷鍵

- `Alt + 1`：總覽頁面
- `Alt + 2`：文獻1
- `Alt + 3`：文獻2
- ...以此類推
- `ESC`：關閉下拉選單

### 其他功能

- 自動為外部連結添加新視窗開啟
- 返回頂部按鈕（滾動超過300px時顯示）
- 響應式表格（自動水平滾動）
- 內容快取機制（提升載入速度）

## 技術規格

- **前端框架**：Pure HTML/CSS/JavaScript（無需額外套件）
- **Markdown 轉換**：marked.js
- **相容性**：現代瀏覽器（Chrome, Firefox, Safari, Edge）
- **響應式**：支援手機、平板、桌面
- **部署**：GitHub Pages, Netlify, Vercel 等靜態託管服務

## 自定義與擴展

### 添加新文獻

1. 在根目錄添加新的 `.md` 檔案
2. 在 `script.js` 的 `literatureData` 對象中添加對應條目
3. 在 `index.html` 的下拉選單中添加新按鈕

### 修改樣式

所有樣式都在 `styles.css` 中，可以輕鬆自定義：
- 修改顏色主題
- 調整字體大小
- 變更布局設計

### 添加新功能

`script.js` 包含所有互動功能，可以擴展：
- 搜尋功能
- 標籤篩選
- 書籤功能

## 授權

本專案為學術研究用途，請遵循相關學術倫理和版權規範。

## 聯絡資訊

如有問題或建議，請透過 GitHub Issues 聯繫。