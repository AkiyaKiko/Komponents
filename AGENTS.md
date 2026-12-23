# Maintaining Komponents

This guide applies to the whole repository. Komponents is the author's personal React 19 and TypeScript collection. The public product is editable source distributed through shadcn. Keep the default experience useful with minimal configuration and keep the installed code easy to change.

## Start here

- Read the task, check `git status --short` and inspect related changes before editing. Preserve unrelated local work. Do not publish, push or deploy unless asked.
- Use Node 26 and the pnpm version in `package.json`. Run `pnpm install --frozen-lockfile` on a clean checkout. Use the workspace lockfile. Keep new runtime dependencies scoped to components that need them.
- Start the Playground with `pnpm dev` and Storybook with `pnpm storybook`. The root commands build workspace dependencies through Turbo. Rerun the build after source or token changes to refresh static references.
- For a quick lookup use `pnpm ui list`, then read `packages/ui/src/components/<id>/<id>.tsx`. The current checkout takes precedence over deployed documentation.

## Design contract

- Read the design foundations in [README.md](./README.md). Define light and dark values together in `packages/theme/src/tokens.css` and `themes.css`. Map utilities in `packages/ui/src/styles/index.css`. Keep the README palette in sync in both languages.
- Prefer semantic utilities such as `bg-primary text-primary-foreground`. Pair foreground and surface colors, including floating toolbars, arrows, bubbles and portals. Check Studio, Grid and Bloom in both modes. Set `data-k-style` on the document root. Keep design overrides in `packages/theme/src/styles.css`. Reserve red for destructive actions or errors. Keep focus visible even on borderless controls.
- Use the existing spacing and radius scale, restrained shadows and clear hierarchy. Reuse Button for actions and Input for fields. Keep visual variants, layout, position, timing and motion independently configurable.
- Use `packages/ui/src/lib/motion.ts`, `styles/motion.css` and `styles/behavior.css` for shared behavior. Preserve custom animation hooks and reduced motion. Test entry, exit and rapid toggling. Avoid layout jumps during exit. Keep stagger optional for lists.
- Preserve keyboard access, accessible names, focus return, form submission, disabled/loading states, refs and controlled/uncontrolled behavior where applicable. Keep Radix semantics intact and avoid nested interactive elements.

## Component changes

1. Use a kebab-case ID and matching folder under `packages/ui/src/components`. Export the component and public types from `packages/ui/src/index.ts`. Keep the primary file self-contained apart from declared dependencies, shared helpers and explicit sibling imports. Follow the existing `../button/button.js` convention. Keep sibling dependencies acyclic.
2. Check [the registry guide](./registry/README.md). Add a description to `registry/default/descriptions.json`. The adapters in `registry/default/items.mjs` and `shared.mjs` rewrite imports and semantic utilities, declare absolute `registryDependencies` and preserve the host type scale, spacing and radii. Put component-only rules in `<id>/<id>.css` and import the sheet from the UI CSS entry. Verify new import patterns, CSS and dependencies in the generated item. A copied component must work outside this monorepo. Never overwrite customized files to get an install to pass.
3. Add or update a Storybook story, a Playground entry and a shared example when appropriate. Demo controls, live preview and copied usage must agree. Distinguish demo-only controls from public props. Use `withButtons` for configurable actions and control `group` for related settings. Check single and double columns, narrow screens and long labels.
4. Keep the Playground screenshot at `docs/playground.png` and reference it locally in both READMEs. Use external HTTPS URLs for other binary demo media. Keep URLs in shared examples and check cross-origin access, seeking and captions. Keep tests independent of external servers. Text SVG sources can stay in the repository.
5. Keep examples renderable during static generation. Access browser APIs in handlers or effects. The Playground registry and `src/registry/usage.ts` supply the examples to `apps/playground/scripts/ai.mjs`. The generator reads built declarations, README design notes and CSS tokens. Preserve the English `## Design foundations` heading and both palette table formats, or update the reader and checks together.
6. Keep new component props and option literals covered by Playground controls. For transformed values, callbacks or slots, connect the actual interaction and register its control in `apps/playground/scripts/props.mjs`. The production Playground build checks declarations and compiles generated usage for individual control changes. Add browser tests for combinations and conditional behavior.
7. Update tests for changed behavior. Include an interaction or regression case when relevant. Avoid unrelated refactors or dependency upgrades.

## Static publication and verification

- `pnpm registry` prepares the `registry/default/<name>/registry.json` fragments and their `ui/` and `lib/` sources, then runs the pinned `shadcn build` from the root `registry.json`. These fragments and source copies are generated. Use `pnpm registry:prepare` to refresh just the inputs. `pnpm build` builds the UI, Playground, AI references and Storybook. Never hand-edit `dist`, `storybook-static`, `apps/playground/public/r`, `public/ai` or generated `llms*.txt`.
- Keep the Pages subpath `/Komponents/` and its case. Use relative links in HTML and canonical URLs in agent documents. Keep `r/registry.json` as the shadcn manifest and `r/index.json` an array of component IDs. Shared items belong only in the manifest. The structured lookup lives separately in `ai/index.json`. Each ID must have an install item and an `ai/components/<id>.md` page. Treat changes to index structure as schema changes.
- For a local source install test use `pnpm ui add dialog --cwd <temporary-react-project>` and follow the printed dependency and CSS instructions. Check shared files, local imports and light/dark overrides. Verify installed examples when changing the registry.
- Before handoff run relevant checks from the root. The full set is `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm test:e2e`. Playwright needs Chromium or the configured Edge fallback. Report any skipped checks and remaining risks.
- CI assembles Storybook under the Playground output and deploys via `.github/workflows/ci.yml` on main. A successful local build does not establish that Pages has updated.
