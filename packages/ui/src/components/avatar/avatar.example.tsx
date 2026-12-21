import { AvatarStatus, Avatar, AvatarImage, AvatarFallback } from './avatar'
import type { AvatarProps, AvatarStatusProps } from './avatar'
export function AvatarExample({
  fallback = 'AK',
  src = '',
  alt = 'Akiya',
  delayMs = 0,
  dotSize = 'sm',
  ring = true,
  statusLabel = 'Available',
  showStatus = false,
  status = 'success',
  position = 'bottom-right',
  pulse = false,
  ...options
}: AvatarProps & {
  dotSize?: AvatarStatusProps['size']
  ring?: boolean
  statusLabel?: string
  showStatus?: boolean
  status?: AvatarStatusProps['variant']
  position?: AvatarStatusProps['position']
  pulse?: boolean
  fallback?: string
  src?: string
  alt?: string
  delayMs?: number
} = {}) {
  return (
    <Avatar {...options}>
      <AvatarImage alt={alt} src={src} />
      <AvatarFallback delayMs={delayMs}>{fallback}</AvatarFallback>
      {showStatus && (
        <AvatarStatus
          size={dotSize}
          ring={ring}
          aria-label={statusLabel}
          variant={status}
          position={position}
          pulse={pulse}
        />
      )}
    </Avatar>
  )
}
