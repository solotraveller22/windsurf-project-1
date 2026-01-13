# 🏸 香港運動場地查詢系統

一個現代化的香港康文署運動場地查詢系統，支持羽毛球和網球場地查詢，提供美觀的用戶界面和完整的後端 API。

## ✨ 功能特色

### 🏟️ 全港場地覆蓋
- **羽毛球場地**: 67個康文署體育館
- **網球場地**: 35個康文署網球場
- **18區覆蓋**: 港島、九龍、新界全區
- **實時查詢**: 按地區、時間、運動類型篩選

### 🎨 現代化設計
- **玻璃擬態**: 半透明背景 + 模糊效果
- **漸變色彩**: 紫藍漸變主題
- **動畫效果**: 流暢的懸停和過渡動畫
- **響應式設計**: 完美適配手機、平板、桌面

### 📱 手機友好
- **觸控優化**: 適合手指觸控的按鈕尺寸
- **自適應佈局**: 網格系統自動調整
- **字體縮放**: 手機版字體大小優化
- **滾動美化**: 自定義滾動條樣式

### 🔧 技術特性
- **Node.js + Express**: 高性能後端服務器
- **SQLite**: 輕量級數據庫存儲
- **Docker**: 容器化部署支持
- **RESTful API**: 標準化 API 接口
- **CORS 支持**: 跨域請求處理

## 🚀 快速開始

### 本地運行

```bash
# 1. 安裝依賴
npm install

# 2. 設置環境變量
cp .env.example .env
# 編輯 .env 文件，設置郵件配置

# 3. 初始化數據庫
npm run setup

# 4. 啟動服務器
npm run dev
```

訪問 [http://localhost:3000](http://localhost:3000) 查看應用。

### Docker 運行

```bash
# 構建鏡像
docker build -t hk-sports-bot .

# 運行容器
docker run -p 3000:3000 hk-sports-bot
```

## 🌐 部署

### Render 部署（推薦）

1. **推送到 GitHub**
2. **連接到 [Render](https://render.com)**
3. **自動部署**（Render 會檢測 `render.yaml`）

詳細步驟請參考 [README-RENDER.md](README-RENDER.md)

### 其他平台

- **Netlify**: 靜態部署 + Serverless Functions
- **Vercel**: 類似 Netlify
- **Heroku**: 支持 Docker 部署
- **AWS**: Elastic Beanstalk 或 ECS

## 📋 API 文檔

### 場地查詢

```http
GET /api/venues/search?sport=badminton&date=2026-01-18&timeSlot=morning&district=深水埗
```

**參數**:
- `sport`: `badminton` | `tennis`
- `date`: `YYYY-MM-DD`
- `timeSlot`: `morning` | `evening` | `all`
- `district`: 地區名稱（可選）

**響應**:
```json
{
  "success": true,
  "data": [
    {
      "id": "LKS",
      "name": "荔枝角公園體育館",
      "district": "深水埗",
      "sport": "badminton",
      "date": "2026-01-18",
      "timeSlot": "morning",
      "available": true,
      "bookingUrl": "https://www.smartplay.lcsd.gov.hk/programme/home"
    }
  ]
}
```

### 場地列表

```http
GET /api/venues/list?sport=badminton&district=深水埗
```

### 健康檢查

```http
GET /health
```

## 🏗️ 項目結構

```
├── 📄 public/                   # 前端文件
│   └── index.html               # 主頁面
├── 📄 src/                      # 後端源碼
│   ├── server.js               # Express 服務器
│   ├── database.js             # 數據庫配置
│   ├── routes/                 # API 路由
│   ├── services/              # 業務邏輯
│   └── utils/                 # 工具函數
├── 📄 scripts/                  # 腳本文件
├── 📄 Dockerfile               # Docker 配置
├── 📄 render.yaml              # Render 部署配置
├── 📄 package.json             # 依賴配置
└── 📄 README.md                # 項目說明
```

## 🛠️ 技術棧

### 前端
- **HTML5 + CSS3**: 現代化標記和樣式
- **JavaScript ES6+**: 現代 JavaScript 特性
- **Font Awesome**: 圖標庫
- **Google Fonts**: Inter 字體

### 後端
- **Node.js**: 運行時環境
- **Express**: Web 框架
- **SQLite**: 數據庫
- **Winston**: 日誌記錄
- **node-cron**: 定時任務
- **Nodemailer**: 郵件發送

### 部署
- **Docker**: 容器化
- **Render**: 雲平台
- **GitHub**: 代碼託管

## 📊 數據來源

場地數據來自康樂及文化事務署（LCSD）官方信息：
- **體育館**: [LCSD 體育館列表](https://www.lcsd.gov.hk/tc/facilities/facilitieslist/landsports/sportcentre.html)
- **網球場**: [LCSD 網球場列表](https://www.lcsd.gov.hk/tc/facilities/facilitieslist/landsports/tennis.html)

## 🎯 使用場景

### 個人用戶
- 快速查找附近可用場地
- 比較不同地區場地選擇
- 直接跳轉到 SmartPLAY 預訂

### 運動愛好者
- 規劃運動時間和地點
- 發現新的運動場地
- 避免場地已滿的情況

### 社區組織
- 活動場地預訂規劃
- 多場地比較選擇
- 時間安排優化

## 🔧 開發

### 添加新場地

1. 編輯 `src/services/scrapers/lcsdVenuesComplete.js`
2. 在對應運動類型數組中添加場地信息
3. 重啟服務器

### 自定義樣式

1. 修改 `public/index.html` 中的 CSS
2. 調整顏色、字體、佈局
3. 測試響應式設計

### API 擴展

1. 在 `src/routes/` 中添加新路由
2. 在 `src/services/` 中實現業務邏輯
3. 更新 API 文檔

## 📄 許可證

MIT License - 可自由使用和修改

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

## 📞 聯繫

如有問題或建議，請通過 GitHub Issues 聯繫。

---

**⚡ 快速部署到 Render，立即擁有你的香港運動場地查詢系統！**
