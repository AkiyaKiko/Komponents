import { ScrollArea } from './scroll-area'
import type { MotionProps } from '../../lib/motion'
export function ScrollAreaExample(options: MotionProps = {}) {
  return (
    <ScrollArea {...options} aria-label="Versions" style={{ width: 'min(300px, 100%)' }}>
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
