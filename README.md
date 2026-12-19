# Komponents

面向 React 19 和 Tailwind CSS v4 的源码组件库。47 个组件按需安装到自己的项目里，之后可以直接修改 TSX 和 Tailwind 类名。复杂交互使用 Radix UI。源码模式不需要安装 `@komponents/ui` 或导入预编译样式。

![Komponents Playground](docs/playground.png)

## 使用 shadcn CLI

在 Komponents 根目录使用 Node.js 26 和 pnpm 12 启动本地注册表。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 [Playground](http://localhost:5173/)，按 `/` 搜索，在组件页点 Install 查看源码和安装命令。保持服务运行，在**使用组件的项目**中运行命令。以下示例假定它已配置 React 19、Tailwind CSS v4 和 shadcn，且 Playground 使用默认端口。尚未初始化 shadcn 时，先在目标项目运行 `pnpm dlx shadcn@latest init`。

```sh
pnpm dlx shadcn@latest add http://localhost:5173/r/button.json http://localhost:5173/r/dialog.json
```

CLI 按目标项目 `components.json` 里的别名写入源码，复用项目的 `cn`，添加所需依赖和 `--k-*` 主题变量。若已有同名文件，请先比较代码再决定是否替换。示例默认使用 `@/components/ui`，其他别名按实际目录调整。

```tsx
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <Button variant="outline" className="rounded-full">
      保存
    </Button>
  )
}
```

## 计时通知

在 [Notification 示例](http://localhost:5173/#notification) 选择弹出角落和时长。点击 Queue 10 可查看自动排队。应用中在页面顶层挂载一个 Provider，子组件通过 Hook 推送消息。

```tsx
'use client'
import { NotificationProvider, useNotifications } from '@/components/ui/notification'

export function Example() {
  return (
    <NotificationProvider
      position="bottom-right"
      duration={5000}
      motion="slide-up"
      exitMotion="fade"
    >
      <Save />
    </NotificationProvider>
  )
}

function Save() {
  const { notify } = useNotifications()
  return (
    <button onClick={() => notify({ title: '已保存', variant: 'success', duration: 3000 })}>
      保存
    </button>
  )
}
```

- `position` 默认为 `top-right`，也可选择 `top-left`、`bottom-left` 或 `bottom-right`。
- 每条消息可单独传 `title`、`description`、`variant`（info、success、warning、error）和 `duration`（毫秒）。默认 5000，传 0 常驻并隐藏进度条。
- 按入队顺序和实测高度分配空间。`maxVisible` 可再限制条数。排队时暂停计时，重新显示后接着倒计时。鼠标悬停和键盘聚焦默认暂停，可通过 `pauseOnHover={false}` 关闭悬停暂停。
- `notify('消息')` 返回数字 ID。调用 `dismiss(id)` 或点 × 关闭单条，`clear()` 清空整个队列。Hook 也返回 `visible` 和 `pending` 两个计数。

## 动效和滚动条

Playground 的 Motion 开关会同步更新预览和 Usage 示例。源码安装会带上共享的 `komponents-motion.ts` 和 CSS 规则。

- 组件默认不开启装饰性动效。用 `motion` 开启淡入淡出，或传 `fade`、`zoom`、`slide-up`、`slide-down`、`slide-left`、`slide-right`、`overshoot`、`bounce`。`exitMotion` 默认沿用入场预设，`motionDuration` 默认 260 毫秒。系统设置减少动态效果时跳过这些动效。
- 普通组件可用 `<Button motion="overshoot" exitMotion="fade" motionVisible={open}>保存</Button>`。隐藏时保留布局并禁用交互。直接卸载不会播放退场。弹窗等复合组件在 `DialogContent`、`SheetContent` 等内容节点设置动效，开关状态自动触发过渡。
- 自定义动效时省略 `motion` 或设为 `false`，通过 `className`、`style` 和动画事件自行控制。加载图标默认旋转，显式传 `motion={false}` 可关闭旋转。
- [ScrollArea](http://localhost:5173/#scroll-area) 使用 Radix 可拖动滑块，默认在内容溢出时显示。可设置 `scrollbar="auto" | "always" | "hover" | "scroll"`。外层通过 `className` 和 `style` 控制尺寸，滚动视口接收 `ref`、`onScroll` 和 `viewportClassName`。给其他原生滚动容器添加 `k-scroll` 也可复用。源码模式可覆盖 `--k-scroll-thumb`、`--k-scroll-hover`、`--k-scroll-active`。滑块形状、悬停和按下样式会随浏览器和系统滚动条设置而变化。

## 列表与加载效果

- [Stack](http://localhost:5173/#stack) 开启 Motion 后可以勾选 Stagger。传 `stagger` 时相邻项默认相隔 70 毫秒，传 `stagger={100}` 可指定间隔。直接子元素需要把 `style` 和 `data-*` 转发到 DOM。Grid、ScrollArea、Accordion、RadioGroup、TableBody、SelectContent、DropdownMenuContent、ContextMenuContent 和 SkeletonGroup 也支持。NotificationProvider 对批量通知按间隔依次显示，开始显示时才计时。
- [Skeleton](http://localhost:5173/#skeleton) 开启 `motion` 后默认使用 `shimmer`，也可选 `effect="wave"`。方向支持 `left-to-right`、`right-to-left`、`top-to-bottom`、`bottom-to-top`、`down-left`、`down-right`、`up-left`、`up-right`。成组时可以在父级 SkeletonGroup 开启动效。
- [Spinner](http://localhost:5173/#spinner) 的 `variant` 支持匀速圆环 `ring`、跳动圆点 `dots`、脉冲 `pulse` 和上慢下快的 `orbit`。Spinner 和 Skeleton 的 `cycleDuration` 控制单次循环毫秒数，独立于进出场时长。

```tsx
import { Skeleton, SkeletonGroup } from '@/components/ui/skeleton'

export function Loading() {
  return (
    <SkeletonGroup motion="slide-up" stagger={100}>
      <Skeleton direction="down-right" className="h-20" />
      <Skeleton direction="down-right" />
      <Skeleton direction="down-right" className="w-2/3" />
    </SkeletonGroup>
  )
}
```

## 控件与提示

- [Slider](http://localhost:5173/#slider) 默认在拖动期间显示数值。示例 `<Slider aria-label="音量" max={200} defaultValue={[60]} formatValue={(n) => n + '%'} />`。使用 `showValue={false}` 关闭气泡。可用 `value` 和 `onValueChange` 受控更新，多滑块可以传多个值。
- [Select](http://localhost:5173/#select) 使用主题色、圆角、高亮和选中标记。NativeSelect 和属性面板在支持 `base-select` 的浏览器使用主题菜单，其他浏览器保留系统选择器。
- [Toast](http://localhost:5173/#toast) 可在 ToastProvider 设置默认 `duration`，也能在单个 Toast 上通过 `duration={2500}` 单独设置毫秒数。未指定时为 5000 毫秒。Notification 倒计时靠近屏幕边缘的一端固定，右侧通知从左向右消退，左侧相反。

## 不使用 shadcn CLI

在本仓库根目录指定目标项目，下面的 `../my-app` 需要替换成实际路径。

```sh
pnpm ui list
pnpm ui add button input dialog --cwd ../my-app
pnpm ui add --all --cwd ../my-app
```

选择按需安装或全部安装。命令将源码、`komponents-cn.ts`、`komponents.css` 放在 `src/components/ui` 中。它会先检查冲突，保留用户修改，跳过相同文件。然后在目标项目执行终端打印的 `pnpm add` 命令，并在 `src/index.css` 中加入第二条导入。

```css
@import 'tailwindcss';
@import './components/ui/komponents.css';
```

两种方式都使用目标项目的 Tailwind 扫描本地 TSX。`bg-k-primary` 等颜色类由 `@theme inline` 映射，使用 `.dark` 切换配色。字号、间距和圆角沿用项目自身的 Tailwind 设置。包含图标的使用示例还需要 `lucide-react`。

## 组件目录

| 分类     | 组件                                                                                       |
| -------- | ------------------------------------------------------------------------------------------ |
| 操作     | Button、ButtonGroup、Toggle、ToggleGroup、IconButton                                       |
| 数据展示 | Badge、Card、Kbd、Avatar、Accordion、Collapsible、Table                                    |
| 表单     | Input、Textarea、Label、NativeSelect、Field、Checkbox、Switch、RadioGroup、Slider          |
| 布局     | Container、Stack、Grid、Separator、Inline、Section、ScrollArea、AspectRatio                |
| 导航     | Tabs、Breadcrumb、Pagination                                                               |
| 弹层     | Dialog、Sheet、AlertDialog、DropdownMenu、ContextMenu、Popover、HoverCard、Tooltip、Select |
| 反馈     | Skeleton、Spinner、Alert、Progress、Toast、Notification                                    |

## 开发和分发

- `pnpm storybook` 打开 [Storybook](http://127.0.0.1:6006/)。每个组件都有文档和使用示例。
- `pnpm registry` 从 `packages/ui/src/components` 重新生成 `apps/playground/public/r/*.json`。开发服务启动和生产构建会自动生成，修改源码后可手动刷新注册表。
- `pnpm build` 生成 `apps/playground/dist`。将该目录部署到站点根路径后，安装按钮会使用当前域名。项目不附带公共托管服务。
- 原有 ESM 和编译 CSS 作为兼容入口保留。工作区可用 `pnpm build:ui`，然后从 `@komponents/ui` 导入组件并在入口引入 `@komponents/ui/styles.css`。该模式使用 [包主题](packages/theme/README.md)。

## 工程结构

```text
komponents/
├── apps/
│   ├── playground/src/
│   │   ├── app/                   页面入口与状态
│   │   ├── components/            导航、预览、属性和代码面板
│   │   ├── demos/                 预览与代码模板
│   │   ├── registry/              组件目录和控件类型
│   │   └── styles/                演示站专用样式
│   └── storybook/.storybook/      框架、Docs、主题工具栏
├── packages/
│   ├── ui/
│   │   ├── src/components/        组件、测试和 stories
│   │   ├── src/lib/               cn 和动效工具
│   │   ├── src/styles/            Tailwind 入口
│   │   ├── src/index.ts           公开组件与类型
│   │   └── dist/                  index.js、index.d.ts、styles.css 及相关声明
│   ├── theme/src/                 tokens.css 与 themes.css
│   ├── config-typescript/         共享编译配置
│   └── config-eslint/             共享静态检查
├── tests/                         Playwright 浏览器测试
├── .changeset/                    版本变更配置
├── .github/workflows/ci.yml       推送和拉取请求检查
├── pnpm-workspace.yaml            工作区与共享依赖版本
├── pnpm-lock.yaml
├── turbo.json
└── package.json
```

## 日常命令

| 命令                                    | 用途                                             |
| --------------------------------------- | ------------------------------------------------ |
| `pnpm dev` 或 `pnpm playground`         | 启动 Playground                                  |
| `pnpm storybook`                        | 启动 Storybook                                   |
| `pnpm build:ui`                         | 只构建组件库                                     |
| `pnpm build`                            | 构建组件库、演示站和静态 Storybook               |
| `pnpm test`                             | Vitest 和 Testing Library 测试                   |
| `pnpm test:watch`                       | 监听组件测试                                     |
| `pnpm exec playwright install chromium` | 首次准备 Chromium                                |
| `pnpm test:e2e`                         | 在 4173 端口临时启动 Playground 并运行浏览器测试 |
| `pnpm typecheck`                        | 检查组件、示例、配置和端到端测试类型             |
| `pnpm lint`                             | 运行 ESLint                                      |
| `pnpm format`、`pnpm format:check`      | 格式化或检查格式                                 |
| `pnpm changeset`                        | 在 Git 仓库中交互创建版本变更记录                |

Turborepo 在启动应用前构建依赖。Playground 导入编译后的组件包，修改组件源码或主题后，在另一终端运行 `pnpm build:ui` 并刷新页面。Storybook 从组件目录读取 stories 和组件实现，也使用构建后的 CSS。新增组件用同目录的 .example.tsx 提供可复制的示例，并在 demos/extended.tsx 注册。当前将 TypeScript 固定在 6.0 系列，以匹配 ESLint 解析器的兼容范围。

浏览器测试使用 Playground 的生产构建，可以与开发服务同时运行。默认使用 Playwright 的 Chromium。Windows 未安装配套浏览器时会尝试系统 Edge。也可以通过环境变量 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指定本地 Chromium 可执行文件。

## 扩展一个组件

1. 在 `packages/ui/src/components/<name>/` 添加实现、同目录测试和 story。在 `packages/ui/src/index.ts` 导出组件与 Props 类型。
2. 在 `apps/playground/src/demos/` 声明控件、默认值、预览和代码模板，在 `registry/component-registry.ts` 注册。文本示例通过 `child` 和 `attributes` 转义，预览不执行用户代码。
3. 执行 `pnpm test`、`pnpm lint`、`pnpm typecheck`、`pnpm build` 和 `pnpm test:e2e`。
4. Changesets 以 `main` 为基准分支。修复使用 patch，新增兼容组件使用 minor，不兼容调整使用 major。CI 仅执行格式、静态检查、单元测试和构建，不发布包。
