import { useEffect } from 'react'
import type { Preview } from '@storybook/react-vite'
import '@komponents/ui/styles.css'

function PortalTheme({ dark }: { dark: boolean }) {
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('komponents-dark', dark)
    return () => {
      root.classList.remove('komponents-dark')
    }
  }, [dark])
  return null
}
const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Component color scheme',
      toolbar: {
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    backgrounds: { disable: true },
  },
  decorators: [
    (Story, { globals, viewMode }) => (
      <div
        className={globals.theme === 'dark' ? 'komponents-dark' : 'komponents-light'}
        style={{
          background: 'var(--komponents-background)',
          color: 'var(--komponents-foreground)',
          fontFamily: 'var(--komponents-font)',
          padding: '2rem',
          minHeight: viewMode === 'docs' ? '10rem' : '100vh',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr)',
          placeItems: 'center',
        }}
      >
        <PortalTheme dark={globals.theme === 'dark'} />
        <Story />
      </div>
    ),
  ],
}

export default preview
