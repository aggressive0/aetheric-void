# AETHERIC VOID · 暗黑塔罗交互应用

> **「牌阵是地图，不是牢笼。」** — 一款带有暗黑神秘学美学的高性能 3D 塔罗牌 Web 应用。

![AETHERIC VOID 预览](https://2018928-1413600525.cos.ap-guangzhou.myqcloud.com/images/0.png)

---

## 概述

AETHERIC VOID 是一个完全在浏览器端运行的塔罗牌交互应用，融合了：

- **Three.js / React Three Fiber** — 3D 卡牌渲染，支持正位/逆位 180° 物理旋转
- **4 种神圣几何牌阵** — 每日一牌 (1)、时间之流 (3)、十字路口 (5)、马蹄铁阵 (7)
- **裂变海报系统** — 1600×900 横版宽银幕海报，自动生成并下载
- **全息粒子特效** — 星尘漂移、Bloom 泛光、暗紫/金色深渊美学
- **78 张完整塔罗牌** — 22 张大阿尔卡纳 + 56 张小阿尔卡纳（权杖/圣杯/宝剑/星币）

---

## 技术栈

| 层级 | 技术 |
|:---|:---|
| **核心框架** | Next.js 14 (App Router) + React 18 + TypeScript |
| **3D 渲染** | Three.js + `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing` |
| **状态管理** | Zustand |
| **DOM 动效** | Framer Motion |
| **样式** | TailwindCSS |
| **海报导出** | html2canvas |
| **CDN** | 腾讯云 COS |

---

## 快速开始

### 环境要求

- Node.js ≥ 18.0
- npm ≥ 9.0

### 安装与运行

```bash
# 克隆仓库
git clone git@github.com:aggressive0/aetheric-void.git
cd aetheric-void

# 安装依赖
npm install

# 启动开发服务器
npx next dev

# 打开浏览器访问
# http://localhost:3000
```

### 构建生产版本

```bash
npx next build
npx next start
```

---

## 牌阵指南

| 牌阵 | 牌数 | 布局 | 用途 |
|:---|:---|:---|:---|
| 每日一牌 | 1 | 居中 | 日常指引、日运 |
| 时间之流 | 3 | 水平散开 | 万能基本盘，过去-现在-未来 |
| 十字路口 | 5 | 十字分叉 | A/B 抉择，五张牌照亮两条路径 |
| 马蹄铁阵 | 7 | 倒 U 拱门 | 中短期发展趋势全景推演 |

---

## 项目结构

```
aetheric-void/
├── src/
│   ├── app/                  # Next.js App Router 页面
│   │   ├── page.tsx          # 主页面（三阶段流程）
│   │   ├── layout.tsx        # 根布局
│   │   └── globals.css       # 全局样式 + 噪点纹理 + 星尘动画
│   ├── components/
│   │   ├── SpreadSelector.tsx    # 牌阵选择页
│   │   ├── SpreadLayout2D.tsx    # 2D 神圣几何法阵卡槽
│   │   ├── CardMesh.tsx          # 3D 卡牌网格（逆位旋转）
│   │   ├── TarotScene.tsx        # 3D 场景（动态摄像机）
│   │   ├── CardDetailModal.tsx   # 卡牌解禁弹窗（星尘特效）
│   │   ├── PosterPreviewModal.tsx # 海报预览弹窗
│   │   ├── PosterContent.tsx     # 海报 DOM 拼装
│   │   └── HiddenPoster.tsx      # 幽灵截图层
│   ├── store/
│   │   └── useTarotStore.ts      # Zustand 全局状态
│   ├── lib/
│   │   ├── tarotData.ts          # 塔罗数据 + 解读
│   │   ├── posterSlots.ts        # 海报卡槽坐标
│   │   └── posterImages.ts       # 牌面路径映射
│   ├── hooks/
│   │   └── usePoster.ts          # html2canvas 导出逻辑
│   └── types/
│       └── tarot.ts              # TypeScript 类型定义
├── public/                   # 静态资源
├── PHASE_HANDOFF_SPEC.md     # 阶段交接文档
└── AGENTS.md                 # 工程架构军规
```

---

## 核心特性

### 3D 卡牌渲染
- 全局复用的 `PlaneGeometry`，零内存泄漏
- 逆位 180° Z 轴物理颠倒，文字保持正向可读
- 动态摄像机自适应（1-3 牌 Z=10，5 牌 Z=13，7 牌 Z=16）
- Bloom 泛光特效 + 金色高亮点光源

### 海报系统
- 隐藏式的幽灵 DOM 层，屏幕外渲染
- `new Image()` 预加载底图，确保 html2canvas 完整截取
- 1600×900 横版宽银幕，支持所有牌阵

### 洗牌动效
- 多米诺骨牌波浪式 stagger 动画
- 78 张牌背连贯起伏 + 金色光晕脉冲

### 2D ↔ 3D 空间对齐
- 十字分叉阵和马蹄铁阵在选牌阶段（2D）和翻牌阶段（3D）严格几何一致
- SVG 暗金虚线能量连接线

---

## 许可证

MIT © 2026 aggressive0

---

*「塔罗真正的力量在展开，不在闭合。」*