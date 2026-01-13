# 🚀 GitHub 部署快速指南

## 📁 準備好的文件夾

你的項目文件夾已經準備好，可以直接拖拽到 GitHub！

## 🎯 部署步驟

### 1. 創建 GitHub 倉庫

1. **訪問 [GitHub](https://github.com)**
2. **點擊 "New repository"**
3. **設置倉庫信息**:
   - Repository name: `hk-sports-venue-bot`
   - Description: `香港運動場地查詢系統 - 全港康文署場地查詢`
   - Public/Private: 選擇 Public
   - **不要勾選** "Add a README file"（已經有了）

### 2. 上傳代碼

#### 方法一：拖拽上傳（最簡單）
1. **點擊 "uploading an existing file"**
2. **拖拽整個文件夾到頁面**
3. **填寫提交信息**:
   - "Initial commit: 香港運動場地查詢系統"
4. **點擊 "Commit changes"**

#### 方法二：Git 上傳
```bash
git init
git add .
git commit -m "Initial commit: 香港運動場地查詢系統"
git branch -M main
git remote add origin https://github.com/yourusername/hk-sports-venue-bot.git
git push -u origin main
```

### 3. 連接到 Render

1. **訪問 [Render](https://render.com)**
2. **註冊/登錄賬戶**
3. **點擊 "New +"**
4. **選擇 "Web Service"**
5. **連接 GitHub**
6. **選擇 `hk-sports-venue-bot` 倉庫**
7. **Render 會自動檢測配置**

### 4. 配置設置

Render 會自動讀取 `render.yaml`，設置如下：
- **Name**: `hk-sports-venue-bot`
- **Environment**: Docker
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Health Check**: `/health`

### 5. 設置環境變量

在 Render 控制台添加：
```bash
NODE_ENV=production
PORT=3000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## ⏱️ 部署時間

- **構建**: 2-3 分鐘
- **部署**: 1-2 分鐘
- **總計**: 約 5 分鐘

## 🎉 部署完成

部署完成後，你會得到：

### 🌐 應用 URL
```
https://hk-sports-venue-bot.onrender.com
```

### 📱 功能測試
- ✅ 訪問主頁
- ✅ 查詢羽毛球場地
- ✅ 查詢網球場地
- ✅ 手機版顯示
- ✅ 預訂連結跳轉

### 🔧 管理面板
- **日誌查看**: Render 控制台
- **環境變量**: 設置配置
- **自動部署**: Git 推送自動更新
- **監控**: 健康檢查狀態

## 📁 文件夾內容

你的文件夾包含：

### 🎯 核心文件
- `public/index.html` - 現代化前端頁面
- `src/server.js` - Express 後端服務器
- `src/services/scrapers/lcsdVenuesComplete.js` - 全港102個場地數據

### 🐳 部署文件
- `Dockerfile` - Docker 容器配置
- `render.yaml` - Render 自動部署配置
- `.dockerignore` - Docker 忽略文件

### 📋 文檔文件
- `README.md` - 項目說明
- `GITHUB-README.md` - GitHub 展示用 README
- `README-RENDER.md` - 詳細部署指南

### ⚙️ 配置文件
- `package.json` - Node.js 依賴
- `.gitignore` - Git 忽略文件
- `.env.example` - 環境變量模板

## 🚀 開始部署

**現在就可以拖拽文件夾到 GitHub，然後連接到 Render 自動部署！**

5分鐘後，你就會有一個在線運行的香港運動場地查詢系統！🎉
