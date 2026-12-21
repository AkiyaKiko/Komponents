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
  description:
    'NotificationProvider and useNotifications manage timed messages. Queue overflow or keep the latest events by discarding older messages.',
  controls: {
    dedupeKey: {
      type: 'text',
      label: 'Deduplication key',
      description: 'Replace previous messages with the same non-empty key.',
    },
    ariaLabel: {
      type: 'text',
      label: 'Accessible name',
      description: 'Name for the notification and its dismiss button.',
    },
    customContent: {
      type: 'boolean',
      label: 'Custom content',
      description: 'Render a message with a programmatic dismiss action.',
    },
    viewportClassName: {
      type: 'text',
      label: 'Viewport class',
      description: 'Classes on the notification stack.',
    },
    className: { type: 'text', label: 'Message class', description: 'Classes on each message.' },
    position: {
      type: 'select',
      label: 'Position',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
      description: 'Corner of the viewport.',
    },
    duration: {
      type: 'select',
      label: 'Duration (ms)',
      options: [1500, 3000, 3200, 5000, 8000, 0],
      description: 'Applies to new messages. Zero disables the timer.',
    },
    maxVisible: {
      type: 'select',
      label: 'Visible limit',
      options: ['Auto', 1, 2, 3, 4, 5],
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
    order: {
      type: 'select',
      label: 'Order',
      options: ['oldest-first', 'newest-first'],
      description: 'First item at the chosen corner.',
    },
    overflow: {
      type: 'select',
      label: 'Overflow',
      options: ['queue', 'discard-oldest'],
      description: 'Keep waiting messages or retain only recent events.',
    },
    width: {
      type: 'number',
      min: 160,
      max: 800,
      label: 'Width (px)',
      description: 'Clamped to the viewport.',
    },
    closable: { type: 'boolean', label: 'Close button', description: 'Show the dismiss action.' },
    showProgress: {
      type: 'boolean',
      label: 'Countdown bar',
      description: 'Hide without stopping the clock.',
    },
    pauseOnHover: {
      type: 'boolean',
      label: 'Pause on hover',
      description: 'Pause the timer while hovering.',
    },
  },
  defaults: {
    customContent: false,
    dedupeKey: '',
    ariaLabel: '',
    viewportClassName: '',
    className: '',
    variant: 'mixed',
    title: 'Export',
    description: 'Your design tokens are ready to download.',
    position: 'top-right',
    duration: 5000,
    maxVisible: 'Auto',
    order: 'oldest-first',
    overflow: 'queue',
    width: 360,
    showProgress: true,
    closable: true,
    pauseOnHover: true,
  },
  preview: ({ maxVisible, ...props }, options) => (
    <NotificationExample
      {...props}
      maxVisible={maxVisible === 'Auto' ? undefined : maxVisible}
      {...options}
    />
  ),
  code: ({
    dedupeKey,
    customContent,
    ariaLabel,
    maxVisible,
    pauseOnHover,
    showProgress,
    closable,
    title,
    description,
    variant,
    ...props
  }) =>
    source
      .replace('../button/button', '@/components/ui/button')
      .replace("'./notification'", "'@/components/ui/notification'")
      .replace(/,\s*type NotificationProviderProps,?/, '')
      .replace(/NotificationExample\([^)]*\)/, 'NotificationExample()')
      .replace(
        /<Actions\s[^>]*\/>/,
        () =>
          '<Actions' +
          attributes({ variant, title, description, dedupeKey, customContent, ariaLabel }) +
          ' />',
      )
      .replace(
        '{...options}',
        (
          attributes({ ...props, ...(maxVisible === 'Auto' ? {} : { maxVisible }) }) +
          (showProgress ? '' : ' showProgress={false}') +
          (closable ? '' : ' closable={false}') +
          (pauseOnHover ? '' : ' pauseOnHover={false}')
        ).trim() + ' {...options}',
      ),
})
