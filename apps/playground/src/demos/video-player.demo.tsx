import { Film } from 'lucide-react'
import {
  demoSources,
  demoTitle,
  demoPoster,
  demoCaptions,
  VideoPlayerExample,
} from '../../../../packages/ui/src/components/video-player/video-player.example'
import { defineDemo, type Props } from '../registry/types'

const playback = 'Playback'
const appearance = 'Appearance'
const interaction = 'Controls'
function example<T extends Props>(props: T) {
  const { src, sources: quality, poster, accentColor, rates, ...rest } = props
  return {
    ...rest,
    src: (demoSources.find((item) => item.label === src) ?? demoSources[0]).src,
    sources: quality && props.controls !== 'native' ? demoSources : undefined,
    poster: poster ? demoPoster : undefined,
    crossOrigin: 'anonymous' as const,
    accentColor: accentColor ? String(accentColor) : undefined,
    rates:
      rates === 'extended'
        ? [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3]
        : [0.5, 1, 1.25, 1.5, 2],
  }
}
export const videoPlayer = defineDemo({
  id: 'video-player',
  title: 'VideoPlayer',
  category: 'Media',
  icon: Film,
  description:
    'Play video with customizable controls. Swipe to seek, slide vertically on the left for brightness or on the right for volume. Double-tap to skip. Use Space, arrows, M, C and F with keyboard focus.',
  controls: {
    src: {
      group: playback,
      label: 'Video file',
      type: 'select',
      options: demoSources.map((item) => item.label),
      description: 'Select the starting resolution of the external Plyr demo video.',
    },
    sources: {
      group: playback,
      label: 'Quality choices',
      type: 'boolean',
      description: 'Switch between encodes in Settings without restarting.',
    },
    captions: {
      group: playback,
      label: 'Caption track',
      type: 'boolean',
      description: 'Include an English WebVTT track. Enable it in Settings or press C.',
    },
    defaultVolume: {
      group: playback,
      label: 'Initial volume',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.05,
      description: 'Set the volume from silent to full where the device permits.',
    },
    rates: {
      group: playback,
      label: 'Playback speeds',
      type: 'select',
      options: ['standard', 'extended'],
      description: 'Choose the playback speeds available in Settings.',
    },
    muted: {
      group: playback,
      label: 'Muted',
      type: 'boolean',
      description: 'Start with sound muted.',
    },
    loop: {
      group: playback,
      label: 'Loop',
      type: 'boolean',
      description: 'Restart when playback ends.',
    },
    autoPlay: {
      group: playback,
      label: 'Autoplay',
      type: 'boolean',
      description: 'Request automatic playback. Browsers usually require muted audio.',
    },
    playsInline: {
      group: playback,
      label: 'Play inline',
      type: 'boolean',
      description: 'Request inline playback on mobile devices.',
    },
    preload: {
      group: playback,
      label: 'Preload',
      type: 'select',
      options: ['metadata', 'auto', 'none'],
      description: 'Hint how much to load before playback.',
    },
    controls: {
      group: interaction,
      label: 'Control layout',
      type: 'select',
      options: ['overlay', 'dock', 'native'],
      description: 'Overlay controls on the image, dock them below, or use the browser player.',
    },
    seekSeconds: {
      group: interaction,
      label: 'Skip interval (s)',
      type: 'number',
      min: 1,
      max: 60,
      description: 'Seconds per skip button, arrow key or double tap.',
    },
    hideDelay: {
      group: interaction,
      label: 'Hide delay (ms)',
      type: 'number',
      min: 0,
      max: 10000,
      step: 100,
      description: 'Hide idle overlay controls during playback. Zero keeps them visible.',
    },
    gestures: {
      group: interaction,
      label: 'Gestures',
      type: 'boolean',
      description: 'Enable swiping, double-tap seeking and double-click fullscreen.',
    },
    shortcuts: {
      group: interaction,
      label: 'Keyboard shortcuts',
      type: 'boolean',
      description: 'Use player shortcuts while focus is in the player.',
    },
    disablePictureInPicture: {
      group: interaction,
      label: 'Disable picture-in-picture',
      type: 'boolean',
      description: 'Hide the floating player action where the platform supports it.',
    },
    title: {
      group: appearance,
      label: 'Title',
      type: 'text',
      description: 'Names the player and labels the custom overlay.',
    },
    poster: {
      group: appearance,
      label: 'Cover image',
      type: 'boolean',
      description: 'Display the cover before playback.',
    },
    aspectRatio: {
      group: appearance,
      label: 'Frame ratio',
      type: 'select',
      options: ['16 / 9', '4 / 3', '1 / 1', '9 / 16', '21 / 9'],
      description: 'Size the frame relative to its container width.',
    },
    fit: {
      group: appearance,
      label: 'Video fit',
      type: 'select',
      options: ['contain', 'cover', 'fill'],
      description: 'Fit the entire picture, crop to the frame, or stretch it.',
    },
    accentColor: {
      group: appearance,
      label: 'Track color',
      type: 'text',
      description: 'Enter a CSS color or leave empty to follow the design style.',
    },
  },
  defaults: {
    src: demoSources[0].label,
    sources: true,
    poster: true,
    captions: true,
    controls: 'overlay',
    aspectRatio: '16 / 9',
    fit: 'contain',
    accentColor: '',
    title: demoTitle,
    seekSeconds: 5,
    defaultVolume: 0.6,
    hideDelay: 2800,
    gestures: true,
    shortcuts: true,
    rates: 'standard',
    loop: false,
    muted: false,
    autoPlay: false,
    playsInline: true,
    preload: 'metadata',
    disablePictureInPicture: false,
  },
  preview: ({ captions, ...props }, options) => (
    <VideoPlayerExample {...example(props)} {...options} captions={captions} />
  ),
  code: ({ captions, ...props }) => {
    const attributes = Object.entries(example(props))
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => '  ' + key + '={' + JSON.stringify(value) + '}')
      .join('\n')
    return (
      'import { VideoPlayer } from "@/components/ui/video-player"\n\n<VideoPlayer\n' +
      attributes +
      (captions
        ? '\n>\n  <track kind="captions" label="English" srcLang="en" src="' +
          demoCaptions +
          '" />\n</VideoPlayer>'
        : '\n/>')
    )
  },
})
