import { motionPresets } from './motion'
export const motionControls = {
  motion: { control: 'select', options: [false, ...motionPresets] },
  exitMotion: { control: 'select', options: motionPresets },
  motionDuration: { control: { type: 'range', min: 0, max: 1200, step: 20 } },
} as const
