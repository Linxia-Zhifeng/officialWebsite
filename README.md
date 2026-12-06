# 林下之风科技 · 官方网站

林下之风科技官方网站。单页企业展示站，采用 Neo-Tech 新未来主义设计：深色背景、青绿色荧光、三维几何与粒子光效。

我们是一家专注于企业数字化服务的软件开发公司。取名"林下之风"，意在秉持清雅、扎实、从容的做事态度——不追逐概念噱头，不做冗余开发，沉下心打磨代码质量，把每一个项目做稳、做实。

## 我们能做什么

- 定制软件系统开发：面向企业全场景需求，打造专属管理系统、业务系统、数据系统
- Web 与移动端开发：官网、后台管理系统、小程序、APP 全端开发，多端数据互通
- 数字化转型咨询：从业务诊断到方案落地，提供全链路数字化规划
- 技术运维与迭代：现有系统的维护、升级、重构，持续优化性能

## 设计风格

- **Neo-Tech 新未来主义**：深色空间 + 青绿荧光 + 网格 + 三维几何
- **品牌主色** `#047857`，**辅助亮色** `#34D399`，**深色背景** `#0F2925`，**浅色** `#F0FDF9`
- **渐变** `#047857 → #10B981 → #34D399`，仅用于 10% 的装饰性元素
- **比例**：70% 深色基底 / 20% 青绿品牌色 / 10% 渐变、荧光、装饰
- 全站仅深色主题，无浅色模式

详细规范见 [DESIGN.md](./DESIGN.md)。

## 技术栈

- Vue 3（Composition API + `<script setup>`）
- TypeScript
- Vite
- **shadcn-vue**（reka-ui + class-variance-authority）
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger**（首屏时间线与滚动入场）
- **Three.js**（首屏三维线框几何与粒子）
- Vue I18n（中 / 英双语）
- Vitest（单元测试）

## 单页结构

整站只有一个页面，导航使用页内锚点：

| 锚点 | 区块 |
|------|------|
| `#top` | 首屏 Hero |
| `#services` | 业务服务 |
| `#capabilities` | 技术能力 |
| `#process` | 合作流程 |
| `#cases` | 客户案例（行业筛选） |
| `#about` | 关于我们（价值观、时间线） |
| `#contact` | 联系我们（表单、FAQ） |

## 开发指南

### 环境准备

需要在本地安装 [Node.js](https://nodejs.org/)（推荐 18+）和 [pnpm](https://pnpm.io/) 包管理器。

### 常用命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本（输出到 docs/）
pnpm build

# 预览生产版本
pnpm preview

# 运行测试
pnpm test
```

### 项目结构

```
src/
├── components/
│   ├── ui/                    # shadcn-vue 基础组件
│   ├── Header.vue             # 固定导航（锚点）
│   ├── Footer.vue
│   ├── HeroSection.vue        # 首屏
│   ├── NeoTechScene.vue       # Three.js 三维场景
│   ├── StatsBand.vue
│   ├── AdvantagesSection.vue
│   ├── ServicesSection.vue
│   ├── CapabilitiesSection.vue
│   ├── ProcessSection.vue
│   ├── CasesSection.vue
│   ├── AboutSection.vue
│   ├── CtaSection.vue
│   ├── ContactSection.vue
│   ├── SectionHeading.vue
│   └── LogoMark.vue
├── composables/
│   └── useScrollAnimation.ts  # GSAP 滚动入场
├── lib/
│   └── utils.ts               # cn()
├── locales/                   # 中英文案
├── pages/
│   └── HomePage.vue           # 唯一页面
├── styles/
│   └── main.css               # Tailwind 入口与主题令牌
├── App.vue
└── main.ts
```

### 功能特性

- 单页沉浸式首屏，Three.js 三维几何与 GSAP 入场动画
- 全部业务内容在一页呈现，锚点平滑滚动
- 案例行业筛选、FAQ 手风琴、联系表单
- 中 / 英文案切换，用户选择持久化到 localStorage
- 响应式布局，适配桌面、平板与移动端
- 遵循 `prefers-reduced-motion` 与键盘可访问性

### 代码规范

- 使用 `<script setup lang="ts">`，Props 和 emits 显式声明类型
- shadcn-vue 组件统一放在 `src/components/ui/`
- 颜色引用 CSS 变量或 Tailwind 主题令牌，不硬编码
- 新增文案需同时添加到 `zh.ts` 和 `en.ts`
- 新增区块需在 `HomePage.vue` 注册，并在 `Header.vue` 中补充锚点
- 不添加全局加载动画，页面直出

## 联系我们

- 邮箱：contact@linxiafeng.com
- 电话：400-888-8888
- 地址：北京市海淀区中关村科技园区

林下之风科技 —— 不浮躁的技术服务
