import type { LayoutProps } from './motion'

export type DialogLayoutProps = {
  textDirection?: LayoutProps['direction']
  textItems?: LayoutProps['align']
  textJustify?: LayoutProps['justify']
  textGap?: LayoutProps['gap']
  textAlign?: LayoutProps['textAlign']
  buttonDirection?: LayoutProps['direction']
  buttonAlign?: LayoutProps['align']
  buttonJustify?: LayoutProps['justify']
  buttonGap?: LayoutProps['gap']
}
export const dialogLayoutDefaults = {
  textDirection: 'vertical',
  textItems: 'stretch',
  textJustify: 'start',
  textGap: 'sm',
  textAlign: 'left',
  buttonDirection: 'horizontal',
  buttonAlign: 'center',
  buttonJustify: 'end',
  buttonGap: 'sm',
} as const satisfies DialogLayoutProps

const directions = ['vertical', 'horizontal']
const items = ['start', 'center', 'end', 'stretch']
const distribute = ['start', 'center', 'end', 'between', 'around', 'evenly']
const gaps = ['none', 'sm', 'md', 'lg']
const select = (options: string[]) => ({ control: 'select' as const, options })
export const dialogLayoutArgs = {
  textAlign: select(['left', 'center', 'right']),
  textDirection: select(directions),
  textItems: select(items),
  textJustify: select(distribute),
  textGap: select(gaps),
  buttonDirection: select(directions),
  buttonAlign: select(items),
  buttonJustify: select(distribute),
  buttonGap: select(gaps),
}
