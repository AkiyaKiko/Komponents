import { Avatar, AvatarImage, AvatarFallback } from './avatar'
import type { MotionProps } from '../../lib/motion'
export function AvatarExample({
  fallback = 'AK',
  src = '',
  alt = 'Akiya',
  delayMs = 0,
  ...options
}: MotionProps & { fallback?: string; src?: string; alt?: string; delayMs?: number } = {}) {
  return (
    <Avatar {...options}>
      <AvatarImage alt={alt} src={src} />
      <AvatarFallback delayMs={delayMs}>{fallback}</AvatarFallback>
    </Avatar>
  )
}
