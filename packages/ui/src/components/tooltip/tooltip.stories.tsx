import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './tooltip'
import { TooltipExample } from './tooltip.example'
const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  parameters: { docs: { description: { component: 'Shows a hint on hover or keyboard focus.' } } },
} satisfies Meta<typeof Tooltip>
export default meta
export const Default: StoryObj = { render: () => <TooltipExample /> }
