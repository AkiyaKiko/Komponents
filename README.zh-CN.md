<p align="center">
  <img src="./apps/playground/public/mark.svg" width="88" height="88" alt="Komponents" />
</p>

<h1 align="center">Komponents</h1>

<p align="center">
  <a href="./README.md">English</a>
</p>

<p align="center">
  <a href="https://akiyakiko.github.io/Komponents/">在线体验</a> ·
  <a href="https://akiyakiko.github.io/Komponents/storybook/">Storybook</a> ·
  <a href="https://akiyakiko.github.io/Komponents/r/registry.json">源码目录</a> ·
  <a href="https://akiyakiko.github.io/Komponents/llms.txt">AI 文档</a>
</p>

这是我自己写、自己用、自己维护的 React 组件库。我把平时做项目常用的样式和交互都整理成了默认预设，省得每次从头调。碰到你也喜欢的组件，欢迎拿去用 :)

- **开箱即用。** 在 Playground 里选个预设、打开动效开关、调几个参数，就能看到效果和对应的代码。
- **源码分发。** 用 shadcn CLI 把 React 和 TypeScript 源码直接装进项目。想改样式就调整 Tailwind CSS v4 类名，想改交互也可以直接改实现。

![Komponents Playground](./docs/playground.png)

## 添加组件

在已配置 Tailwind CSS v4 和 shadcn 的 React 19 项目中运行以下命令。

```sh
pnpm dlx shadcn@latest add https://akiyakiko.github.io/Komponents/r/button.json
```

其他组件可以在 [Playground](https://akiyakiko.github.io/Komponents/) 里点 **Install** 复制安装命令。更多示例见 [Storybook](https://akiyakiko.github.io/Komponents/storybook/)。

经常安装组件的话，可以在项目里注册一次别名，以后直接用 `@komponents/组件名` 安装。

```sh
pnpm dlx shadcn@latest registry add "@komponents=https://akiyakiko.github.io/Komponents/r/{name}.json"
pnpm dlx shadcn@latest add @komponents/button
```

CLI 复用项目的路径别名和 `cn` 工具，通过 `registryDependencies` 解析主题变量、公共 CSS、动画、动效工具和子组件。每个组件的专用样式随组件按需安装。升级时请先检查已有源码和样式，保留本地修改。

## 设计基础

在 Playground 或 Storybook 顶部切换整套设计风格。在自己的应用中，把 `data-k-style` 放在 `<html>` 上，弹窗等通过 Portal 渲染的组件就会一起切换。亮暗模式可以单独设置。

```ts
document.documentElement.dataset.kStyle = 'grid'
document.documentElement.classList.toggle('dark', true)
```

| 风格             | 配色与形态                           |
| ---------------- | ------------------------------------ |
| `studio`（默认） | 冷灰与靛蓝，适中的圆角和轻阴影       |
| `grid`           | 翡翠绿、等宽字、小圆角和偏移硬阴影   |
| `bloom`          | 暖灰与莓果色，大圆角和柔和的扩散阴影 |

下表以 Studio 为基准。各风格保留组件变体和状态色的语义。

- **让内容先被看见。** 冷灰色打底，柔和的蓝紫色标记主操作、焦点和即时反馈。次要操作优先用浅色填充、留白或四角线框，避免每层容器都画一圈边框。
- **相同的操作复用相同的组件。** 弹窗里的按钮沿用 Button 的变体和交互。布局、视觉层级与动效分别配置，键盘焦点始终可见。动效按需开启，并尊重减少动态效果的系统偏好。
- **保持统一的节奏。** 组件包以 Inter 和系统无衬线字体为基础，间距单位为 4px，字号为 13 / 15 / 16px，圆角为 6 / 9 / 14px，基础过渡为 150ms。像素值按根字号 16px 换算。

| 语义令牌             | 浅色      | 深色      | 用途               |
| -------------------- | --------- | --------- | ------------------ |
| `background`         | `#ffffff` | `#191a20` | 页面底色           |
| `card`               | `#ffffff` | `#212229` | 浮层与卡片         |
| `foreground`         | `#22232a` | `#f0f0f6` | 正文               |
| `muted`              | `#f6f6f9` | `#282930` | 弱对比底色         |
| `border`             | `#e3e4e9` | `#383942` | 分隔线             |
| `primary`            | `#5d61b5` | `#afb2f8` | 主操作与气泡       |
| `primary-foreground` | `#ffffff` | `#212344` | 主色上的文字与图标 |
| `accent`             | `#eeeffc` | `#323451` | 轻量强调           |
| `ring`               | `#7478ce` | `#b8baff` | 键盘焦点           |
| `destructive`        | `#b44650` | `#f09ba4` | 破坏性操作         |

组件包使用 `--komponents-primary`。通过 shadcn 安装的源码使用 `--k-primary` 和 `bg-k-primary`，默认保留宿主项目的字号、间距和圆角。定制主色时一起调整前景色与悬停色，分别检查浅色和 `.dark` 下的对比度。

## AI 快速查询

把 [llms.txt](https://akiyakiko.github.io/Komponents/llms.txt) 链接交给助手即可按需查阅。通过[组件索引](https://akiyakiko.github.io/Komponents/ai/index.json)查找 ID，再读取对应的[单组件文档](https://akiyakiko.github.io/Komponents/ai/components/button.md)，获取安装命令、TSX 示例和类型声明。主题定制参见[设计基础](https://akiyakiko.github.io/Komponents/ai/design.md)和[完整令牌 JSON](https://akiyakiko.github.io/Komponents/ai/tokens.json)。维护本仓库前请阅读 [AGENTS.md](./AGENTS.md)。

## 本地开发

使用 Node.js 26 和 `package.json` 指定的 pnpm 版本。

运行 `pnpm registry` 会准备[分发源码目录](./registry/README.md)，再由 `shadcn build` 从根目录的 [registry.json](./registry.json) 构建静态文件。

如需自行托管，运行 `pnpm ui registry --base https://example.com/r/ --out-dir ./dist/r`，把生成目录托管到对应地址。[分发清单](https://akiyakiko.github.io/Komponents/r/registry.json)包含所有条目，[ID 列表](https://akiyakiko.github.io/Komponents/r/index.json)仅包含组件。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

另开终端运行 `pnpm storybook` 可启动 Storybook。运行 `pnpm build` 可构建两个站点和源码目录。
