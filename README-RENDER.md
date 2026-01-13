# 🚀 Render 部署指南

## 📁 Render 部署文件

```
Project Bot 1/
├── 📄 Dockerfile                 # Docker 容器配置
├── 📄 render.yaml                # Render 服務配置
├── 📄 .dockerignore              # Docker 忽略文件
├── 📄 src/server.js              # Express 服務器
├── 📄 public/index.html           # 前端頁面
├── 📄 src/services/scrapers/     # 場地數據
├── 📄 package.json               # 依賴配置
└── 📄 README-RENDER.md           # 部署指南
```

## 🛠️ 部署方式

### 方法一：GitHub 連接（推薦）

1. **推送到 GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/hk-sports-venue-bot.git
git push -u origin main
```

2. **連接到 Render**
   - 訪問 [render.com](https://render.com)
   - 連接 GitHub 賬戶
   - 選擇此倉庫
   - Render 會自動檢測 `render.yaml`

3. **配置環境變量**
   - 在 Render 控制台設置環境變量
   - 設置數據庫連接（如需要）

### 方法二：直接部署

1. **註冊 Render 賬戶**
2. **創建 Web Service**
3. **選擇 Docker**
4. **連接 GitHub 倉庫**
5. **配置設置**

## ⚙️ 配置說明

### Dockerfile
- **基礎鏡像**: Node.js 18 Alpine
- **工作目錄**: `/app`
- **依賴安裝**: `npm ci --only=production`
- **健康檢查**: `/health` 端點
- **啟動命令**: `npm start`

### render.yaml
- **Web Service**: 主應用服務
- **Static Site**: 前端靜態文件（可選）
- **Database**: PostgreSQL 數據庫（可選）

### 環境變量
```bash
NODE_ENV=production
PORT=3000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
SMARTPLAY_USERNAME=your-username
SMARTPLAY_PASSWORD=your-password
```

## 🌐 部署後訪問

### 主應用
- **URL**: `https://your-app-name.onrender.com`
- **API**: `https://your-app-name.onrender.com/api/venues/search`
- **前端**: `https://your-app-name.onrender.com/`

### 靜態站點（可選）
- **URL**: `https://your-frontend-name.onrender.com`

## 📱 功能測試

部署完成後測試：

### 1. 健康檢查
```bash
curl https://your-app-name.onrender.com/health
```

### 2. 場地查詢
```bash
curl "https://your-app-name.onrender.com/api/venues/search?sport=badminton&date=2026-01-18&timeSlot=morning"
```

### 3. 前端頁面
- 訪問主頁
- 測試查詢功能
- 測試手機響應式

## 🔧 故障排除

### 常見問題

1. **構建失敗**
   - 檢查 `package.json` 依賴
   - 確認 `Dockerfile` 語法
   - 查看構建日誌

2. **啟動失敗**
   - 檢查端口配置（必須是 3000）
   - 確認健康檢查路徑
   - 查看應用日誌

3. **API 錯誤**
   - 檢查 CORS 設置
   - 確認環境變量
   - 查看服務日誌

### 調試命令

```bash
# 本地測試 Docker
docker build -t hk-sports-bot .
docker run -p 3000:3000 hk-sports-bot

# 檢查日誌
render logs your-service-name
```

## 📊 Render 計劃

### 免費計劃限制
- **750 小時/月**：足夠全月運行
- **512MB RAM**: 適合輕量應用
- **睡眠模式**: 15分鐘無活動後休眠
- **冷啟動**: 首次請求可能較慢

### 升級選項
- **Starter ($7/月)**: 無睡眠模式
- **Standard ($25/月)**: 更多資源
- **Pro ($100/月)**: 高性能

## 🎯 部署優勢

### vs Netlify
- ✅ **完整後端**: Express + 數據庫
- ✅ **真實 API**: 不需要 Serverless Functions
- ✅ **持久運行**: 無睡眠限制（付費計劃）
- ✅ **數據庫**: 內建 PostgreSQL 支持

### vs Vercel
- ✅ **Node.js 原生**: 直接運行 Express
- ✅ **Docker 支持**: 容器化部署
- ✅ **數據庫集成**: 簡單數據庫設置

## 🚀 部署完成

你的香港運動場地查詢系統將會：

1. **全球訪問**: 通過 Render CDN
2. **完整後端**: Express + SQLite/PostgreSQL
3. **真實 API**: 場地查詢、訂閱、通知
4. **自動部署**: Git 推送自動更新
5. **監控面板**: Render 控制台

**準備完成！現在可以部署到 Render 了！** 🎉
