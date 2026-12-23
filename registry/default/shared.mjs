import { css } from '../../scripts/registry/css.mjs'
import { read, ui } from '../../scripts/registry/workspace.mjs'

function palette(file) {
  const text = read('packages/theme/src/' + file + '.css')
  return Object.fromEntries(
    Array.from(text.matchAll(/--komponents-([\w-]+):\s*(#[0-9a-f]+);/gi), ([, key, value]) => [
      'k-' + key,
      value,
    ]),
  )
}
export const light = palette('tokens')
const dark = palette('themes')
const theme = Object.fromEntries(
  Object.keys(light).map((key) => ['color-' + key, 'var(--' + key + ')']),
)
const block = (selector, vars) =>
  selector +
  ' {\n' +
  Object.entries(vars)
    .map(([key, value]) => '  --' + key + ': ' + value + ';')
    .join('\n') +
  '\n}\n'
export const sourceCSS = (path) => read(path).replaceAll('--komponents-', '--k-')
const behavior = sourceCSS(ui + '/styles/behavior.css')
export const animations = sourceCSS(ui + '/styles/motion.css')

const presets =
  sourceCSS('packages/theme/src/styles.css') +
  sourceCSS('registry/default/komponents-styles/overrides.css')
export const localStyles =
  block(':root, .komponents-light', light) +
  block('.dark, .komponents-dark', dark) +
  block('@theme inline', theme) +
  presets +
  behavior

export function sharedItems(address) {
  return [
    {
      name: 'komponents-theme',
      title: 'Komponents color tokens',
      description: 'Namespaced light and dark colors and their Tailwind CSS v4 utilities.',
      type: 'registry:theme',
      cssVars: { theme, light, dark },
    },
    {
      name: 'komponents-styles',
      title: 'Komponents shared styles',
      description: 'Common control styles, surfaces and the Studio, Grid and Bloom design presets.',
      type: 'registry:style',
      extends: 'none',
      registryDependencies: [address('komponents-theme')],
      css: css(presets + behavior),
    },
    {
      name: 'komponents-animations',
      title: 'Komponents animation styles',
      description: 'Shared keyframes, transitions and reduced-motion rules.',
      type: 'registry:style',
      extends: 'none',
      registryDependencies: [address('komponents-theme')],
      css: css(animations),
    },
    {
      name: 'komponents-motion',
      title: 'Komponents motion and layout helpers',
      description: 'React helpers for transitions, list staggering and layout attributes.',
      type: 'registry:lib',
      registryDependencies: [address('komponents-animations')],
      files: [
        {
          path: 'lib/komponents-motion.ts',
          target: '@lib/komponents-motion.ts',
          type: 'registry:lib',
          content: read(ui + '/lib/motion.ts'),
        },
      ],
    },
  ]
}
