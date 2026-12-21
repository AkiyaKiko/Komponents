import { NotificationProvider, useNotifications } from './notification'
import { Button } from '../button/button'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationExample } from './notification.example'
const meta = {
  title: 'Feedback/Notification',
  component: NotificationExample,
  argTypes: {
    variant: { control: 'select', options: ['mixed', 'info', 'success', 'warning', 'error'] },
  },
  args: {
    variant: 'mixed',
    position: 'top-right',
    duration: 5000,
    motion: 'slide-left',
    exitMotion: 'fade',
  },
} satisfies Meta<typeof NotificationExample>
export default meta
export const Default: StoryObj<typeof meta> = {}

export const LiveEvents: StoryObj<typeof meta> = {
  args: {
    order: 'newest-first',
    overflow: 'discard-oldest',
    maxVisible: 4,
    duration: 3200,
    showProgress: false,
    closable: false,
    pauseOnHover: false,
  },
}
export const Persistent: StoryObj<typeof meta> = { args: { duration: 0, maxVisible: 2 } }

function Updates() {
  const { notify, dismiss, clear } = useNotifications()
  function send() {
    const id = notify({
      dedupeKey: 'sync',
      ariaLabel: 'Sync update',
      content: (
        <>
          <strong>Sync complete</strong>{' '}
          <Button size="sm" onClick={() => dismiss(id)}>
            Got it
          </Button>
        </>
      ),
    })
  }
  return (
    <>
      <Button onClick={send}>Publish update</Button>
      <Button variant="ghost" onClick={clear}>
        Clear
      </Button>
    </>
  )
}
export const CustomContent: StoryObj<typeof meta> = {
  render: () => (
    <div className="komponents-dark">
      <NotificationProvider duration={0} closable={false} width={310}>
        <Updates />
      </NotificationProvider>
    </div>
  ),
}
