# Komponents

[简体中文](./README.zh-CN.md)

[Playground](https://akiyakiko.github.io/Komponents/) · [Storybook](https://akiyakiko.github.io/Komponents/storybook/) · [Registry](https://akiyakiko.github.io/Komponents/r/index.json)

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
