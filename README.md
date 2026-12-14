# Komponents

Komponents 是为个人主页、博客和轻量应用准备的 React 组件库。当前版本包含七个基础组件，两套配色，一个可调参数的 Playground 和一套 Storybook 文档。

![Komponents Playground 中的按钮、属性和示例代码](docs/playground.png)

## 在本地启动

使用 Node.js 24.11+ 和 pnpm 12.26.0。根目录的 `packageManager` 固定了 pnpm 版本。首次安装后，在两个终端中分别运行需要的服务。

```sh
pnpm install
pnpm dev
```

Playground 默认位于 [localhost:5173](http://localhost:5173)。按 `/` 聚焦搜索框，输入名称后按 Enter 选择组件。右侧修改属性，底部的 TSX 示例会同步更新。点 Reset 可以清空预览状态。右上角提供浅色、深色和跟随系统三种显示方式。

```sh
pnpm storybook
```

Storybook 位于 [localhost:6006](http://localhost:6006)。每个组件都有 Docs、Controls 和示例。通过工具栏切换组件的浅色和深色主题。

## 在网站里使用

工作区内的 React 19 项目可以在 `dependencies` 添加 `"@komponents/ui": "workspace:*"`，然后在根目录执行 `pnpm install` 和 `pnpm build:ui`。外部项目可安装本地压缩包。当前未发布到 npm。

```sh
pnpm build:ui
pnpm --filter @komponents/ui pack
```

在另一个项目中运行 `pnpm add <压缩包的完整路径>`。确保已有 React 和 React DOM 19。应用入口只需导入一次样式。

```tsx
import '@komponents/ui/styles.css'
import { Badge, Button, Card, Input, Stack } from '@komponents/ui'

export function ProfileEditor() {
  return (
    <Card>
      <Stack>
        <Badge variant="success" className="profile-status">
          Available
        </Badge>
        <label>
          Name
          <Input name="name" placeholder="Your name" />
        </label>
        <Button onClick={() => console.log('Save')}>Save changes</Button>
      </Stack>
    </Card>
  )
}
```

示例里的 `profile-status` 可以由你自己的网站定义。Playground 中含图标的示例还会导入 `lucide-react`，组件库本身没有这个运行时依赖。

## 组件

| 组件      | 主要属性                                 | 默认行为                                              |
| --------- | ---------------------------------------- | ----------------------------------------------------- |
| Button    | `variant`、`size`、`disabled`、`loading` | 主按钮，`type="button"`。加载时禁用并设置 `aria-busy` |
| Badge     | `variant`、`size`                        | 中性色小标签，支持 success、info、warning 等状态      |
| Card      | `variant`、`padding`                     | 描边卡片，支持组合任意子元素                          |
| Input     | `size`、`type`、`aria-invalid`           | 原生文本框。`size` 用于视觉尺寸，可选 sm、md、lg      |
| Container | `size`、`gutter`                         | 居中，默认最大宽度 75rem                              |
| Stack     | `direction`、`align`、`gap`              | 默认纵向排列，子元素横向拉伸                          |
| Grid      | `columns`、`gap`                         | 1 至 4 个等宽列，默认两列                             |

所有组件支持原生属性、React 19 的 `ref` 和 `className`，并导出对应的 `*Props` 类型。图标按钮应使用 `size="icon"` 并提供 `aria-label`。在表单里显式使用 `type="submit"` 触发提交。输入框需要可访问名称，建议使用 `label`。

## 主题与样式

默认使用浅色。给页面或局部容器添加 `.komponents-dark` 或 `.dark` 可以开启深色，嵌套 `.komponents-light` 可以恢复浅色。直接覆盖语义变量即可定制。参见[主题说明](packages/theme/README.md)。

Vite 库模式生成 ESM 和编译后的 CSS。React、React DOM、JSX runtime 和运行时依赖都保留为外部引用。TypeScript 通过 `emitDeclarationOnly` 生成声明文件。Tailwind CSS v4 的 `@theme inline` 映射主题变量，只扫描组件实现，不启用 Preflight。构建时用 `:where(.komponents)` 限制工具类的作用范围，宿主页面里的 `.grid` 等同名类不受影响。宿主无需配置 Tailwind。额外传入的类由宿主提供样式，`cn()` 会合并冲突的工具类。

## 目录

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
│   │   ├── src/lib/               cn 工具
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

Turborepo 在启动应用前构建依赖。Playground 导入编译后的组件包，修改组件源码或主题后，在另一终端运行 `pnpm build:ui` 并刷新页面。Storybook 从组件目录读取 stories 和组件实现，也使用构建后的 CSS。当前将 TypeScript 固定在 6.0 系列，以匹配 ESLint 解析器的兼容范围。

浏览器测试使用 Playground 的生产构建，可以与开发服务同时运行。默认使用 Playwright 的 Chromium。Windows 未安装配套浏览器时会尝试系统 Edge。也可以通过环境变量 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指定本地 Chromium 可执行文件。

## 扩展一个组件

1. 在 `packages/ui/src/components/<name>/` 添加实现、同目录测试和 story。在 `packages/ui/src/index.ts` 导出组件与 Props 类型。
2. 在 `apps/playground/src/demos/` 声明控件、默认值、预览和代码模板，在 `registry/component-registry.ts` 注册。文本示例通过 `child` 和 `attributes` 转义，预览不执行用户代码。
3. 执行 `pnpm test`、`pnpm lint`、`pnpm typecheck`、`pnpm build` 和 `pnpm test:e2e`。
4. Changesets 以 `main` 为基准分支。修复使用 patch，新增兼容组件使用 minor，不兼容调整使用 major。CI 仅执行格式、静态检查、单元测试和构建，不发布包。
