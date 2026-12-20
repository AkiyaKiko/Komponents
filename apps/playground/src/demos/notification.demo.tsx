import { Bell } from 'lucide-react'
import { NotificationExample } from '../../../../packages/ui/src/components/notification/notification.example'
import source from '../../../../packages/ui/src/components/notification/notification.example.tsx?raw'
import { defineDemo } from '../registry/types'
import { attributes } from './common'

export const notification = defineDemo({
  id: 'notification',
  title: 'Notification',
  category: 'Feedback',
  icon: Bell,
  description: 'Queues timed messages in a corner. Hover or focus a message to pause its timer.',
  controls: {
    position: {
      type: 'select',
      label: 'Position',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
      description: 'Corner of the viewport.',
    },
    duration: {
      type: 'select',
      label: 'Duration (ms)',
      options: [1500, 3000, 5000, 8000, 0],
      description: 'Applies to new messages. Zero disables the timer.',
    },
    maxVisible: {
      type: 'select',
      label: 'Visible limit',
      options: ['Auto', 1, 2, 3, 5],
      description: 'Auto fits the available height.',
    },
    variant: {
      type: 'select',
      label: 'Variant',
      options: ['mixed', 'info', 'success', 'warning', 'error'],
      description: 'Style of new messages.',
    },
    title: { type: 'text', label: 'Title', description: 'Prefix for each numbered message.' },
    description: { type: 'text', label: 'Message', description: 'Message body.' },
    pauseOnHover: {
      type: 'boolean',
      label: 'Pause on hover',
      description: 'Pause the timer while hovering.',
    },
  },
  defaults: {
    variant: 'mixed',
    title: 'Export',
    description: 'Your design tokens are ready to download.',
    position: 'top-right',
    duration: 5000,
    maxVisible: 'Auto',
    pauseOnHover: true,
  },
  preview: ({ maxVisible, ...props }, options) => (
    <NotificationExample
      {...props}
      maxVisible={maxVisible === 'Auto' ? undefined : maxVisible}
      {...options}
    />
  ),
  code: ({ maxVisible, pauseOnHover, title, description, variant, ...props }) =>
    source
      .replace('../button/button', '@/components/ui/button')
      .replace("'./notification'", "'@/components/ui/notification'")
      .replace(/,\s*type NotificationProviderProps,?/, '')
      .replace(/NotificationExample\([^)]*\)/, 'NotificationExample()')
      .replace(
        /<Actions\s[^>]*\/>/,
        () => '<Actions' + attributes({ variant, title, description }) + ' />',
      )
      .replace(
        '{...options}',
        (
          attributes({ ...props, ...(maxVisible === 'Auto' ? {} : { maxVisible }) }) +
          (pauseOnHover ? '' : ' pauseOnHover={false}')
        ).trim() + ' {...options}',
      ),
})
