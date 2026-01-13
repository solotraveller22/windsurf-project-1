# HK Sports Venue Bot (MVP)

## 功能範圍
- **目標平台**: 多個香港運動場地預訂平台（康文署/SmartPLAY、私營場館）
- **運動項目**: 羽毛球、網球
- **時段**: 早上 (06:00-12:00) 和 晚上 (18:00-23:00)
- **自動化程度**: 查詢空位 + 訂閱提醒（MVP）
- **通知渠道**: Web App + Email/Push

## 技術架構
- **後端**: Node.js + Express
- **資料庫**: SQLite (開發) / PostgreSQL (生產)
- **排程**: node-cron
- **通知**: Email (Nodemailer) + Web Push
- **爬蟲/查詢**: Puppeteer/Playwright (針對不同平台)
- **前端**: 簡單 HTML/CSS/JS (管理介面)

## MVP 功能
1. **場地查詢**: 根據運動類型、日期、時段查詢空位
2. **訂閱提醒**: 用戶可訂閱特定場地/時段的空位通知
3. **通知系統**: 當有符合條件的空位時發送通知
4. **管理介面**: 簡單的 Web 管理面板

## 指令介面 (Web API)
```
GET /api/search?sport=badminton&date=2026-01-20&time=morning
POST /api/watch (訂閱提醒)
DELETE /api/watch/:id (取消訂閱)
GET /api/status (查看訂閱狀態)
```

## 部署
- 本機開發: `npm run dev`
- 雲端部署: Railway/Fly.io/VPS

## 注意事項
- 本版本僅提供查詢和提醒功能
- 自動預訂功能需要額外開發和風險評估
- 請遵守各平台的服務條款
