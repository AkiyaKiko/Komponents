<p align="center">
  <img src="./apps/playground/public/mark.svg" width="88" height="88" alt="Komponents" />
</p>

<h1 align="center">Komponents</h1>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://akiyakiko.github.io/Komponents/">Playground</a> ·
  <a href="https://akiyakiko.github.io/Komponents/storybook/">Storybook</a> ·
  <a href="https://akiyakiko.github.io/Komponents/r/index.json">Registry</a>
</p>

Komponents is the React component library I build, use, and maintain for my own projects. I keep the defaults I reach for most often, so I can start building right away. Feel free to borrow what works for you :)

- **Ready-made presets.** Pick a variant, flip a switch for motion, or adjust a few values in the Playground. The code updates as you go.
- **Editable source.** The shadcn CLI copies React and TypeScript files into your project. Style them with Tailwind CSS v4, change the defaults, or rewrite the component.

![Komponents Playground](./docs/playground.png)

## Add a component

In a React 19 project with Tailwind CSS v4 and shadcn configured, run

```sh
pnpm dlx shadcn@latest add https://akiyakiko.github.io/Komponents/r/button.json
```

For other components, open the [Playground](https://akiyakiko.github.io/Komponents/), choose **Install**, and copy the command. Browse [Storybook](https://akiyakiko.github.io/Komponents/storybook/) for more examples.

## Run locally

Use Node.js 26 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm storybook` in a separate terminal for Storybook. Use `pnpm build` to build both sites and the registry.
