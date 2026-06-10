# 塔罗视觉交互 Web 项目 - Phase Handoff Spec

## 〇、 全局上下文同步 (Global Context)

- **项目定位:** 高性能 PC Web 优先的视觉交互塔罗牌应用，具备强烈的神秘学与宗教感美学。
- **技术栈:** React 18 + Next.js (App Router) + Zustand + `@react-three/fiber` (R3F) + Framer Motion + TailwindCSS。
- **MVP 资产:**
  - 核心离线大模型解析数据 (`tarot_output.json`) 已完备。
  - 所有的图片都上传到云端上了。
- **核心流转:** 牌阵选择 (Spread) -> 盲盒选牌与洗牌 (Shuffle/Pick) -> 3D 阻尼翻牌渲染 (3D Flip) -> 沉浸式全屏解析卷轴 (Reading Modal)。

## 一、 当前任务大盘状态 (State of the Union)

| 阶段 (Phase)    | 模块名称                                    | 状态 (Status) | 核心产出物 (Artifacts)                                                                                                                                                                                                          |
| :------------ | :-------------------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Phase 1-8** | 数据骨架、双向绑定选牌、3D 翻牌物理反馈、洗牌算法、全屏解析弹层       | 🟢 **DONE** | `useTarotStore.ts`, `TarotScene.tsx`, `CardMesh.tsx`, `CardDetailModal.tsx`                                                                                                                                                |
| **Phase 9**   | 牌阵系统 (1/3/5张)、动态 3D 坐标分配、UI 字体排版修正、星光补偿 | 🟢 **DONE** | `SpreadSelector.tsx`, `cardShared.ts`, `page.tsx`                                                                                                                                                                          |
| **Phase 10**  | 逆位 180 度真实渲染、牌阵入口 1:1 重构、虚空星尘特效、3D 场景提亮 | 🟢 **DONE** | `CardMesh.tsx` (Html 外移 + Z 轴旋转), `SpreadSelector.tsx` (金色边框排版), `CardDetailModal.tsx` (stardust-drift), `TarotScene.tsx` (ambientLight 2.0 + 高亮点光源), `globals.css` (stardust-drift keyframes)                             |
| **Phase 11**  | 洗牌波浪动效、去 Emoji 化、羊皮纸背景、3D 间距拉伸          | 🟢 **DONE** | `page.tsx` (多米诺骨牌波浪洗牌 + boxShadow 金色光晕), `SpreadSelector.tsx` (✧ 替换 ✨, grid 强制横排, 细长塔罗比例), `globals.css` (bg-void-parchment 径向渐变 + 噪点 overlay), `cardShared.ts` (3 牌间距 -4→-5.5, 4→5.5)                                     |
| **Phase 12**  | 裂变海报模块（幽灵渲染层 + html2canvas 宿命羁绊导出）      | 🟢 **DONE** | `HiddenPoster.tsx` (fixed 离屏 + 1/3/5 牌阵绝对定位贴图), `posterSlots.ts` (卡槽坐标映射), `SaveChronicleButton.tsx` (html2canvas scale:2 + PNG 下载), `page.tsx` (解读区底部保存按钮)                                                                |
| **Phase 13**  | 双轨制海报渲染与二维码占位（展示弹窗 + 幽灵绝对几何截图）          | 🟢 **DONE** | `PosterPreviewModal.tsx` (深渊渐变 + framer-motion 粒子 + 视差展示层), `PosterContent.tsx` (百分比绝对定位 DOM 拼装), `HiddenPoster.tsx` (800×1200 / 1600×1000 锁死 + QR 芒星占位), `usePoster.ts` (800ms 预载延迟 + html2canvas), `page.tsx` (查看宿命海报入口) |
| **Phase 13+** | 横版宽银幕海报重构 + 底图预加载 + 黑屏修复 | 🟢 **DONE** | `posterSlots.ts` (全牌阵统一 1600×900 + 新卡槽坐标), `HiddenPoster.tsx` (`new Image()` 预加载 + `onBgLoaded` 回调 + 条件渲染底图 `<img>`), `PosterContent.tsx` (底图 `<img>` 移至 HiddenPoster, 仅保留纹理/光晕/卡牌), `PosterPreviewModal.tsx` (`bgLoaded` 状态门控保存按钮 + "底图加载中…" 提示 + 统一预览缩放), `usePoster.ts` (CAPTURE_DELAY 2000ms) |
| **Phase 14** | 2D/3D 神圣几何空间对齐：4 牌阵法阵 | 🟢 **DONE** | `SpreadSelector.tsx` (4 种牌阵 + 马蹄铁图标), `SpreadLayout2D.tsx` (新建: 1/3/5/7 绝对定位法阵 + CrossroadsLines/HorseshoeLines SVG 能量流线), `page.tsx` (导入 SpreadLayout2D 替换 flat flex), `cardShared.ts` (5 牌十字阵 Y 轴分叉 + 7 牌马蹄铁坐标), `TarotScene.tsx` (动态摄像机 Z: <=3→10, 5→13, 7→16), `posterSlots.ts` (SpreadType 扩展至 7 + 马蹄铁海报卡槽) |
| **Phase 14+** | 解除宽度封锁 + 释放垂直滚动 + 5/7 牌阵放大 | 🟢 **DONE** | `page.tsx` (废弃 `mx-auto max-w-6xl` → `w-screen`; 选牌阶段 `h-screen overflow-hidden` → `min-h-screen overflow-y-auto pb-32`; 阅读阶段 `h-screen flex` 保持固定), `SpreadLayout2D.tsx` (SVG viewBox 500/600→700 扩大法阵空间; HorseshoeLines path 百分比→像素坐标修复 SVG 渲染兼容性) |
| **Phase 14++** | 海报二维码注入（修复本地路径 → COS） | 🟢 **DONE** | `HiddenPoster.tsx` (PosterContent 下方新增 `<img src="https://...qr-code.jpg" crossOrigin="anonymous">` 绝对定位: 右下角 120×120, zIndex:100, borderRadius:8px, 暗金 boxShadow + border。**根因修复**: 本地 `/images/qr-code.jpg` 不存在 → 改为 COS CDN URL) |
| **Phase 15** | 全量重型法阵注入：关系牌阵 / 凯尔特十字 / 黄道十二宫 | 🟢 **DONE** | `useTarotStore.ts` (新增 `SpreadKey` 类型 7 变体), `SpreadSelector.tsx` (7 种牌阵 + pentagon/knot/circle 图标 + `spreadKey` 字段), `SpreadLayout2D.tsx` (`spreadKey` prop 分叉 7-card→horseshoe vs relationship; 新增 10-card 凯尔特十字十字架+法柱 SVG 流线; 12-card 黄道十二宫三角函数环形星盘+星环 SVG), `cardShared.ts` (`getCardPositions(cardCount, spreadKey)` 新增 relationship/keltic_cross/zodiac; `getCardRotation()` 凯尔特十字牌 2 Z 轴 PI/2), `CardMesh.tsx` (`extraRotation` prop → 外层 `<group rotation={[...extraRotation]}>`), `TarotScene.tsx` (`spreadKey` prop 贯穿至 getCardPositions/getCardRotation; 摄像机 Z: >=12→22, >=10→18), `posterSlots.ts` (SpreadType 扩展 10/12 + 凯尔特十字/十二宫海报卡槽) |

