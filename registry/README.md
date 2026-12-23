# Komponents registry

Run `pnpm registry` from the repository root. This prepares the source tree, runs the pinned shadcn CLI and copies the built catalog and install items to `apps/playground/public/r/`. The Playground adds `index.json` with UI IDs for navigation and AI lookup.

## Edit the source

| Change                                                       | Authoring location                                         |
| ------------------------------------------------------------ | ---------------------------------------------------------- |
| Catalog name, homepage and shared includes                   | [Root registry.json](../registry.json)                     |
| UI implementation and component-only styles                  | `packages/ui/src/components/<id>/<id>.tsx` and `<id>.css`  |
| Search descriptions                                          | [descriptions.json](./default/descriptions.json)           |
| Install paths, imports and npm dependencies                  | [items.mjs](./default/items.mjs)                           |
| Shared items and their dependency graph                      | [shared.mjs](./default/shared.mjs)                         |
| Scoped radius, shadow and font overrides for source installs | [overrides.css](./default/komponents-styles/overrides.css) |

A fresh `pnpm install --frozen-lockfile` runs the prepare hook. After editing source, run `pnpm registry:prepare` before invoking the CLI directly. Use the same command if lifecycle scripts were skipped.

```sh
pnpm registry:prepare
pnpm exec shadcn build registry.json --output ./public/r
```

The root [registry.json](../registry.json) includes shared items and the UI catalog. Each item has a generated `registry/default/<name>/registry.json` whose file paths are relative to its own directory. Edit the authoring files above. Git ignores the generated fragments and source copies so the monorepo maintains one implementation per component.

```text
registry.json
registry/default/
  registry.json                            UI includes
  button/registry.json                     UI item
  button/ui/button.tsx                     target @ui/button.tsx
  komponents-motion/registry.json           shared library
  komponents-motion/lib/komponents-motion.ts
  komponents-animations/registry.json       shared CSS
  komponents-styles/registry.json           shared CSS
  komponents-theme/registry.json            Tailwind variables
```

## Dependency rules

| Item                    | shadcn type      | Source and effect                                                                                                           |
| ----------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `komponents-theme`      | `registry:theme` | `packages/theme/src/{tokens,themes}.css` supply `cssVars.light`, `dark` and `theme` for Tailwind v4.                        |
| `komponents-styles`     | `registry:style` | Theme presets, scoped overrides and `packages/ui/src/styles/behavior.css` share the color tokens.                           |
| `komponents-animations` | `registry:style` | `packages/ui/src/styles/motion.css` provides shared keyframes and reduced-motion rules. Hover effects use the color tokens. |
| `komponents-motion`     | `registry:lib`   | `packages/ui/src/lib/motion.ts` installs at `@lib/komponents-motion.ts` and pulls in `komponents-animations`.               |
| UI component            | `registry:ui`    | Installs at `@ui/<id>.tsx` with shared styles, imported helpers, sibling components, npm packages and its own `css`.        |

The adapter maps the package's relative imports to `@/registry/default/<name>/...` and `@/lib/utils`. The CLI rewrites those imports and the `@ui` and `@lib` targets using the host's `components.json`. Keep sibling imports acyclic. Use `dependencies` for npm packages and absolute `registryDependencies` URLs for Komponents items, so a URL install works without registering a namespace first.

## Verify a static registry

The built `r/registry.json` contains a flat list with no `include`. Each `r/<name>.json` includes the installable source or CSS. To test without Pages, build with the final base URL and serve the parent directory at that address.

```sh
pnpm ui registry --base http://127.0.0.1:4188/r/ --out-dir ./public/r
pnpm exec shadcn list http://127.0.0.1:4188/r/registry.json
pnpm exec shadcn search http://127.0.0.1:4188/r/registry.json --query button
pnpm exec shadcn view http://127.0.0.1:4188/r/dialog.json
```

In a separate React project configured for shadcn and Tailwind v4, run `pnpm dlx shadcn@latest add http://127.0.0.1:4188/r/dialog.json`. Check the button import, motion helper, color variables and shared animations. Review any overwrite prompts against the host's edits.

See the [shadcn registry guide](https://ui.shadcn.com/docs/registry/getting-started), [manifest schema](https://ui.shadcn.com/docs/registry/registry-json) and [item schema](https://ui.shadcn.com/docs/registry/registry-item-json).
