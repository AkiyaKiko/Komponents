import type { Meta, StoryObj } from '@storybook/react-vite'
import { VideoPlayer } from './video-player'
import { demoSources, demoPoster, demoTitle, VideoPlayerExample } from './video-player.example'

const meta = {
  title: 'Media/VideoPlayer',
  component: VideoPlayer,
  parameters: {
    docs: {
      description: {
        component:
          'Play with Space or K. Use arrows to seek and adjust volume, M to mute, C for captions and F for fullscreen. Double-tap either side to skip, swipe horizontally to seek, or swipe vertically on the left for brightness and right for volume.',
      },
    },
  },
  args: {
    title: demoTitle,
    src: demoSources[0].src,
    poster: demoPoster,
    sources: demoSources,
    controls: 'overlay',
    defaultVolume: 0.6,
    hideDelay: 2800,
    seekSeconds: 5,
    shortcuts: true,
    gestures: true,
    fit: 'contain',
    aspectRatio: '16 / 9',
  },
  argTypes: {
    controls: { control: 'select', options: ['overlay', 'dock', 'native'] },
    fit: { control: 'select', options: ['contain', 'cover', 'fill'] },
    defaultVolume: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    accentColor: { control: 'color' },
  },
  render: (args) => (
    <div style={{ width: 'min(100%, 760px)' }}>
      <VideoPlayerExample {...args} />
    </div>
  ),
} satisfies Meta<typeof VideoPlayer>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Portrait: Story = {
  args: {
    aspectRatio: '9 / 16',
    fit: 'cover',
    controls: 'dock',
    style: { maxWidth: 300, marginInline: 'auto' },
  },
}
export const Compact: Story = {
  args: { style: { maxWidth: 310 }, motion: 'fade', accentColor: '#f9be88' },
}
export const Native: Story = { args: { controls: 'native' } }
export const Unavailable: Story = {
  args: { src: './unavailable-video.mp4', poster: undefined, sources: [] },
}
