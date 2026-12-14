import type { Preview } from '@storybook/react-vite'
import '@komponents/ui/styles.css'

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
          placeItems: 'center',
        }}
      >
        <Story />
      </div>
    ),
  ],
}

export default preview
