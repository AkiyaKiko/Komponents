import { VideoPlayer, type VideoPlayerProps } from './video-player'

// Demo assets only. Installed components always use the caller's own media.
const trailer = 'https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-'
export const demoSources = [
  { label: '576p', src: trailer + '576p.mp4' },
  { label: '720p', src: trailer + '720p.mp4' },
] as const
export const demoPoster = trailer + 'HD.jpg'
export const demoCaptions = trailer + 'HD.en.vtt'
export const demoTitle = 'View From a Blue Moon · Trailer'

export function VideoPlayerExample({
  captions = true,
  ...props
}: VideoPlayerProps & { captions?: boolean }) {
  return (
    <VideoPlayer crossOrigin="anonymous" {...props}>
      {captions && <track kind="captions" label="English" srcLang="en" src={demoCaptions} />}
    </VideoPlayer>
  )
}
