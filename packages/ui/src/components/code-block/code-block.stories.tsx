import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlockExample } from './code-block.example'
const meta = {
  title: 'Data display/CodeBlock',
  component: CodeBlockExample,
  args: {
    code: 'const name = "Studio"\\nconsole.log(name)',
    language: 'TypeScript',
    copy: true,
    numbers: true,
    wrap: false,
  },
  parameters: {
    docs: {
      description: {
        component: 'Display source code with optional line numbers, wrapping and copying.',
      },
    },
  },
} satisfies Meta<typeof CodeBlockExample>
export default meta
export const Default: StoryObj<typeof meta> = {}
