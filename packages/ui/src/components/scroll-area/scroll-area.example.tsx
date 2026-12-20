import { ScrollArea } from './scroll-area'
import type { ScrollAreaProps } from './scroll-area'
export function ScrollAreaExample({
  height = 192,
  ...options
}: ScrollAreaProps & { height?: number } = {}) {
  return (
    <ScrollArea
      {...options}
      aria-label="Versions"
      style={{ maxHeight: height, width: 'min(300px, 100%)' }}
    >
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '8px 4px',
            fontSize: 14,
          }}
        >
          <span>Version 1.{20 - i}</span>
          <small style={{ opacity: 0.68 }}>{i === 0 ? 'Latest' : 'Release'}</small>
        </div>
      ))}
    </ScrollArea>
  )
}
