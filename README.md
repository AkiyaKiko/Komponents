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
  <a href="https://akiyakiko.github.io/Komponents/r/registry.json">Registry</a> ·
  <a href="https://akiyakiko.github.io/Komponents/llms.txt">AI docs</a>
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

For repeated installs, register a project alias once and use it with `add`.

```sh
pnpm dlx shadcn@latest registry add "@komponents=https://akiyakiko.github.io/Komponents/r/{name}.json"
pnpm dlx shadcn@latest add @komponents/button
```

The CLI uses your project’s aliases and `cn` helper. It resolves shared tokens, CSS, animations, motion helpers and sibling components through `registryDependencies`. Each component carries its own extra styles. Review local edits before replacing files or CSS.

## Design foundations

Switch the whole library from the Playground or Storybook toolbar. In an app, set `data-k-style` on `<html>` so dialogs and other portals inherit the same design. Keep light and dark mode independent.

```ts
document.documentElement.dataset.kStyle = 'grid'
document.documentElement.classList.toggle('dark', true)
```

| Style              | Palette and shape                                                  |
| ------------------ | ------------------------------------------------------------------ |
| `studio` (default) | Cool neutrals, indigo, balanced corners and low shadows            |
| `grid`             | Emerald, monospace labels, tight corners and offset shadows        |
| `bloom`            | Warm neutrals, berry accents, rounded surfaces and diffuse shadows |

The following foundations describe Studio. Each design preserves component variants and the same status roles.

- **Keep the content in focus.** Start with cool neutrals. Reserve soft indigo for the main action, focus and immediate feedback. Use a tint, open corners or whitespace for quieter actions so nested surfaces need fewer outlines.
- **Compose familiar controls.** A dialog action uses the same Button variants and interactions as a standalone button. Configure layout, emphasis and motion independently. Keep keyboard focus visible and respect reduced motion when enabling animation.
- **Keep a steady rhythm.** The package uses Inter with system sans fallbacks, a 4px spacing unit, 13 / 15 / 16px type, 6 / 9 / 14px radii and a 150ms base transition. Pixel equivalents assume a 16px root.

| Token                | Light     | Dark      | Use                        |
| -------------------- | --------- | --------- | -------------------------- |
| `background`         | `#ffffff` | `#191a20` | Canvas                     |
| `card`               | `#ffffff` | `#212229` | Raised surface             |
| `foreground`         | `#22232a` | `#f0f0f6` | Body text                  |
| `muted`              | `#f6f6f9` | `#282930` | Quiet surface              |
| `border`             | `#e3e4e9` | `#383942` | Dividers                   |
| `primary`            | `#5d61b5` | `#afb2f8` | Primary action and bubbles |
| `primary-foreground` | `#ffffff` | `#212344` | Content on primary         |
| `accent`             | `#eeeffc` | `#323451` | Soft emphasis              |
| `ring`               | `#7478ce` | `#b8baff` | Keyboard focus             |
| `destructive`        | `#b44650` | `#f09ba4` | Destructive actions        |

The package uses `--komponents-primary`. Source installed via shadcn uses `--k-primary` and `bg-k-primary`, keeping the host project's type scale, spacing and radii by default. Tune primary, foreground-on-primary and hover colors together. Check contrast in both light and `.dark` modes.

## AI lookup

Give your assistant [llms.txt](https://akiyakiko.github.io/Komponents/llms.txt) to start. Find an ID in the [component index](https://akiyakiko.github.io/Komponents/ai/index.json), then fetch just its [component page](https://akiyakiko.github.io/Komponents/ai/components/button.md) for the install command, TSX example and type declarations. For theming, see the [design reference](https://akiyakiko.github.io/Komponents/ai/design.md) and [all tokens as JSON](https://akiyakiko.github.io/Komponents/ai/tokens.json). Read [AGENTS.md](./AGENTS.md) before changing this repository.

## Run locally

Use Node.js 26 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm registry` to prepare the [registry source tree](./registry/README.md) and build the static files with `shadcn build`. The entry point is [registry.json](./registry.json).

For a self-hosted registry, generate absolute dependency URLs with `pnpm ui registry --base https://example.com/r/ --out-dir ./dist/r`. Serve that directory at the same URL. The [manifest](https://akiyakiko.github.io/Komponents/r/registry.json) describes all items. The [ID list](https://akiyakiko.github.io/Komponents/r/index.json) contains components only.

Run `pnpm storybook` in a separate terminal for Storybook. Use `pnpm build` to build both sites and the registry.
