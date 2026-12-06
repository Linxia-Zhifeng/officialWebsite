# AGENTS.md - 林下之风科技官网项目说明

## 项目概述

林下之风科技官方网站，是一个基于 Vue 3 + TypeScript + Vite 构建的**单页企业展示网站**。整站采用 Neo-Tech 新未来主义设计语言：深色背景、青绿色荧光、三维几何、粒子与光效，传达"可靠、高效、清朗"的品牌感知。

全站只有一个页面，导航使用页内锚点，不包含多路由与多页面。

## 技术栈

- **框架**：Vue 3（Composition API + `<script setup>`）
- **语言**：TypeScript
- **构建工具**：Vite
- **UI 组件库**：shadcn-vue（基于 reka-ui + class-variance-authority）
- **样式**：Tailwind CSS v4（CSS-first 配置）+ 少量组件级 CSS
- **动画**：GSAP + ScrollTrigger
- **三维视觉**：Three.js（Hero 线框几何体与粒子）
- **图标**：lucide-vue-next
- **国际化**：Vue I18n（中 / 英）
- **测试**：Vitest + @vue/test-utils

## 项目结构

```
teal/
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn-vue 基础组件
│   │   │   ├── accordion/
│   │   │   ├── badge/
│   │   │   ├── button/
│   │   │   ├── card/
│   │   │   ├── input/
│   │   │   ├── label/
│   │   │   ├── sheet/
│   │   │   └── textarea/
│   │   ├── Header.vue             # 固定顶部导航（锚点）
│   │   ├── Footer.vue
│   │   ├── LogoMark.vue           # 纯 SVG 几何 Logo
│   │   ├── HeroSection.vue        # 首屏
│   │   ├── NeoTechScene.vue       # Three.js 三维场景
│   │   ├── StatsBand.vue          # 数据指标
│   │   ├── AdvantagesSection.vue
│   │   ├── ServicesSection.vue
│   │   ├── CapabilitiesSection.vue
│   │   ├── ProcessSection.vue
│   │   ├── CasesSection.vue       # 案例筛选与网格
│   │   ├── AboutSection.vue       # 关于、价值观、时间线
│   │   ├── CtaSection.vue
│   │   ├── ContactSection.vue     # 表单、联系信息、FAQ
│   │   └── SectionHeading.vue
│   ├── composables/
│   │   └── useScrollAnimation.ts  # GSAP 入场动画扫描
│   ├── lib/
│   │   └── utils.ts               # cn() 类名合并
│   ├── locales/
│   │   ├── index.ts
│   │   ├── zh.ts
│   │   └── en.ts
│   ├── pages/
│   │   └── HomePage.vue           # 唯一页面，组合全部区块
│   ├── styles/
│   │   └── main.css               # Tailwind 入口与 Neo-Tech 主题
│   ├── test/
│   │   └── setup.ts
│   ├── tests/
│   │   └── HomePage.test.ts
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 页面区块与锚点

| 锚点 | 区块 | 说明 |
|------|------|------|
| `#top` | Hero | 首屏、三维几何、主 CTA |
| `#services` | 业务服务 | 四类核心服务 |
| `#capabilities` | 技术能力 | 六项能力、技术栈跑马灯 |
| `#process` | 合作流程 | 五步流程 |
| `#cases` | 客户案例 | 行业筛选 + 案例网格 |
| `#about` | 关于我们 | 公司介绍、价值观、时间线 |
| `#contact` | 联系我们 | 表单、联系信息、FAQ |

导航、Hero CTA、页脚链接全部使用 `href="#..."`，不再使用 vue-router。

## 开发命令

```bash
pnpm install
pnpm dev        # 开发服务器，默认端口 2020（占用时自动 +1）
pnpm build      # 类型检查并构建到 docs/
pnpm preview
pnpm test
```

## 设计规范

详见 [DESIGN.md](./DESIGN.md)。

核心色板：

| 令牌 | 色值 | 用途 |
|------|------|------|
| `--brand` | `#047857` | 品牌主色 |
| `--accent-soft` | `#34D399` | 辅助亮色、荧光 |
| `--surface-2` | `#0F2925` | 深色背景层 |
| `--ink-inverse` | `#F0FDF9` | 浅色文字/反色 |
| 渐变 | `#047857 → #10B981 → #34D399` | 仅 10% 装饰使用 |

配色比例：70% 深色基底、20% 青绿色品牌色、10% 渐变/荧光/装饰。

## 代码规范

### 组件
- 使用 `<script setup lang="ts">`
- shadcn-vue 组件放在 `src/components/ui/`，业务区块放在 `src/components/`
- 类名统一通过 `cn()` 合并
- 图标使用 lucide-vue-next 或纯 SVG，禁止 Emoji

### 样式
- 优先使用 Tailwind 工具类
- 颜色必须引用 CSS 变量或 Tailwind 主题令牌，不硬编码
- 按钮与图片不使用渐变和阴影
- 卡片只做颜色变化，不做 hover 位移/缩放动画
- 全站仅深色主题，不提供浅色模式

### 动画
- GSAP 负责首屏时间线与滚动入场
- 滚动入场统一使用 `data-reveal` / `data-reveal-delay` 属性，由 `scanReveals()` 扫描
- 尊重 `prefers-reduced-motion`
- 不添加全局加载动画，页面直出

### 国际化
- 所有文案放在 `locales/zh.ts` 与 `locales/en.ts`
- 数组型文案（服务、案例、FAQ 等）通过 `tm()` + `computed` 读取，确保切换语言时响应式更新
- 新增文案必须同时补充中英文

## 注意事项

1. 新增区块需在 `HomePage.vue` 中注册，并在 `Header.vue` 中补充锚点
2. 新增加载逻辑前请先确认是否必要——项目要求页面直出
3. 三维场景需在卸载时释放 Three.js 资源
4. 保持 Logo 为纯 SVG 矢量图形
