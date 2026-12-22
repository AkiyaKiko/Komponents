import { useEffect } from 'react'
import type { Preview } from '@storybook/react-vite'
import '@komponents/ui/styles.css'

function PortalTheme({ dark, design }: { dark: boolean; design: string }) {
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('komponents-dark', dark)
    root.dataset.kStyle = design
    return () => {
      root.classList.remove('komponents-dark')
      delete root.dataset.kStyle
    }
  }, [dark, design])
  return null
}
const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    design: {
      description: 'Design style',
      toolbar: { icon: 'paintbrush', items: ['studio', 'grid', 'bloom'], dynamicTitle: true },
    },
    theme: {
      description: 'Component color scheme',
      toolbar: {
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', design: 'studio' },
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
        <PortalTheme design={globals.design} dark={globals.theme === 'dark'} />
        <Story />
      </div>
    ),
  ],
}

export default preview
