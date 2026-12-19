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
  <a href="https://akiyakiko.github.io/Komponents/r/index.json">源码目录</a>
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

## 本地开发

使用 Node.js 26 和 `package.json` 指定的 pnpm 版本。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

另开终端运行 `pnpm storybook` 可启动 Storybook。运行 `pnpm build` 可构建两个站点和源码目录。
