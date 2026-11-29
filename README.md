# 潘柯宇 Panky · 个人品牌主页

面向外部伙伴、创业者与新老朋友的个人主页。融合 `starc007/ui-components`（**beUI**）的设计细节与动效机制，内置 **Lenis v1.3.26** 惯性平滑滚动引擎，兼顾前 COO / 市场主管的专业分量与独立 AI 探索者的松弛感。

---

## 核心设计亮点

1. **高格调品牌叙事（黑曜石 + 香槟金克制配色）**
   - 摒弃廉价彩虹/蓝紫模板，遵循 `beUI` 的 **Monochrome + Concentric Radius（同心圆角：`24px` 外框嵌套 `18px` 内胆，全站控件统一胶囊 `rounded-full`）** 规范。
   - 将真实经历提炼为清晰的跨周期叙事线：**成都理工大学城乡规划（宏观系统底座） → 币小白早期核心至市场部主管（30,000+ 真实用户冷启动） → web3.pro 首席运营官 COO（机构级全案代运营与峰会外交） → 间隔年周期淬炼与婚姻里程碑 → AI 智能体商业化独立构建者**。

2. **全链路惯性平滑滚动（Smooth Scroll）**
   - 本地集成 `vendor/lenis.min.js`（`lerp: 0.1`, `duration: 1.2`, 经典指数缓出曲线 `1.001 - 2^(-10t)`），同时支持滚轮惯性平滑、吸顶偏移锚点平滑跳转及系统无障碍 `prefers-reduced-motion` 自动降级。
   - 配备顶部 **弹簧平滑阅读进度条（ScrollProgressBar）** 与右下角 **SVG 圆环进度返回顶部按钮（ScrollProgressCircle）**。

3. **精选移植的 `beUI` 交互与动效技巧**
   - **ExpandingArrowButton & MetallicButton**：首屏主次双行动按钮，分别具备胶囊展开点阵箭头与流光金属边框效果，叠加 **Magnetic** 鼠标磁吸物理。
   - **TiltCard 3D 光泽档案卡**：精细指针设备悬停时呈现三维透视倾角与跟随光源反射（触屏设备自动静默防粘滞）。
   - **Timeline 横向弹性履历舞台**：完整复刻视差大号年份背景、上下中心辐射牵引线（Cables）、五线标尺刻度（GapTicks）与弹簧拖拽物理，并与下方深度档案面板实时联动。
   - **SharedLayoutBg 弹簧滑动胶囊**：导航栏与业务版图筛选器均配备平滑位移的共享背景胶囊。
   - **NumberTicker & ScrollReveal**：关键指标按数位纵向滚轮翻转，页面区块带 `blur(8px)` 渐显过渡。
   - **ThemeToggle & CopyButton**：支持 View Transition 圆形模糊扩散的深浅主题切换，以及带描边打勾动画的邮箱/微信一键复制按钮。

---

## 本地预览方式

```bash
cd /Users/panky/.gemini/antigravity/scratch/personal-intro-website
python3 -m http.server 8080
```

随后访问 `http://localhost:8080` 即可体验完整效果。

## 联系方式与部署后如何收到访客留言

1. **替换公开联系方式**：打开 `index.html` 搜索 `data-copy=`，将默认的邮箱（`hi@panky.me`）与微信号（`Panky_AI`）替换为您的常用账号。
2. **开启访客留言自动发到您的邮箱（免费零后端，推荐 Web3Forms）**：
   - 访问 https://web3forms.com ，输入您的收件邮箱，10 秒即可免费拿到一串 `Access Key`。
   - 打开 `script.js` 顶部的 `FORM_CONFIG`，把拿到的密钥填到 `web3formsKey: "你的密钥"` 中即可（或使用 Formspree 填入 `formEndpoint`）。
   - 未配置密钥前，访客点击提交会自动生成「一键打开邮箱发送」和「复制留言全文」按钮，确保不错过任何来信。

## 中英文双语切换

页面右上角内置 `中 / EN` 分段胶囊切换按钮，支持一键无刷新切换全站中英文版本，并自动记忆访客偏好。
