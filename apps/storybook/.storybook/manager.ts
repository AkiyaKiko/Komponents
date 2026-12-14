import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Komponents',
    colorPrimary: '#5d61b5',
    colorSecondary: '#5256a5',
    appBg: '#f8f8fb',
    appBorderColor: '#e3e4e9',
    textColor: '#22232a',
    barSelectedColor: '#5256a5',
    fontBase: 'Inter, system-ui, sans-serif',
  }),
})
