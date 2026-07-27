# MiniProgram

> PrenatalBond 胎教互动小程序 - 微信小程序前端

## 技术栈

- **框架**：原生微信小程序
- **基础库**：3.0+

## 快速开始

### 1. 安装微信开发者工具

下载地址：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html

### 2. 导入项目

打开微信开发者工具 → 导入项目 → 选择本目录

### 3. 配置 API 地址

编辑 `utils/request.js`，修改 `BASE_URL` 为后端 API 地址：

```javascript
const BASE_URL = 'http://localhost:8080/api/v1'  // 开发环境
```

### 4. 配置 AppID

编辑 `project.config.json`，填入你的小程序 AppID。

## 页面结构

```
pages/
  index/        首页（今日互动、宝宝状态）
  login/        登录页
  space/        宝宝空间（创建/加入）
  record/       录音页
  playback/     播放页
  calendar/     互动日历
  poems/        诗词库（列表/详情）
  stories/      故事库（列表/详情）
  report/       周报
  profile/      个人中心
  partner/      伴侣动态
```

## TabBar

| 首页 | 日历 | 诗词 | 我的 |
|------|------|------|------|
| 🏠 | 📅 | 📖 | 👤 |
