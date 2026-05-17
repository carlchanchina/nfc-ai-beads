# NFC 智能情绪珠子 🌌

> 碰一下 NFC 珠子，开启 AI 冥想体验

## 简介

这是一个 PWA 单页面应用，结合 NFC 标签和 Web 技术，为用户提供情绪管理与冥想体验。

### 核心功能

- 🌟 **NFC 触碰启动** - 碰一下 NFC Tag 自动打开网页
- 🎵 **AI 音乐播放** - 根据情绪自动推荐/播放音乐
- 🧘 **呼吸练习** - 可视化呼吸动画引导
- 📱 **PWA 可安装** - 支持添加到手机主屏幕
- 🎨 **多珠子人格** - 不同珠子不同主题

### 珠子类型

| 珠子 | 类型 | 主题功能 |
|------|------|----------|
| 黑曜石 | obsidian | 冥想/呼吸 |
| 紫水晶 | amethyst | 睡眠音乐 |
| 木珠 | wood | AI 禅修 |
| 红玛瑙 | agate | 情绪记录 |
| 白水晶 | crystal | AI 对话 |

## 快速开始

### 本地运行

```bash
# 使用任意静态服务器
npx serve .

# 或使用 Python
python -m http.server 8080
```

### 访问方式

基础 URL：`https://your-domain.com`

带珠子参数：`https://your-domain.com/?bead=obsidian`

## NFC 写入

使用 NFC Tools 等应用写入以下 URL：

```
https://your-domain.com/?bead=obsidian
```

## 部署到 Cloudflare Pages

### 方法 1: GitHub 集成 (推荐)

1. 将仓库连接到 Cloudflare Pages
2. 构建命令留空
3. 输出目录设置为 `./`
4. 绑定自定义域名

### 方法 2: Wrangler CLI

```bash
# 安装 wrangler
npm install -g wrangler

# 登录
wrangler login

# 创建 Pages 项目
wrangler pages project create nfc-ai-beads

# 部署
wrangler pages deploy . --project-name nfc-ai-beads
```

## 技术栈

- 原生 HTML + CSS + JavaScript
- Web Audio API (音频生成)
- PWA (Manifest + Service Worker)
- Cloudflare Pages (托管)

## 文件结构

```
NFC-AI-Beads/
├── index.html          # 主页面
├── manifest.json       # PWA 配置
├── sw.js              # Service Worker
├── _redirects         # Cloudflare 重定向
├── assets/            # 静态资源
│   └── images/        # 图标
└── README.md
```

## 后续扩展

- [ ] 集成 OpenAI API 实现 AI 对话
- [ ] 添加 Spotify 音乐集成
- [ ] 情绪历史记录 (localStorage)
- [ ] 微信小程序版本

## 许可证

MIT License

---

**打造你的 AI 情绪饰品** ✨