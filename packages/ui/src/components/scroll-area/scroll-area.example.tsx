'use client'
import { useRef } from 'react'
import { Button } from '../button/button'
import { ScrollArea } from './scroll-area'
import type { ScrollAreaProps } from './scroll-area'
export function ScrollAreaExample({
  height = 192,
  heightMode = 'fixed',
  maxHeight = 192,
  showScrollAction = false,
  orientation = 'both',
  ...options
}: ScrollAreaProps & { height?: number; heightMode?: string; showScrollAction?: boolean } = {}) {
  const viewport = useRef<HTMLDivElement>(null)
  return (
    <div style={{ width: 'min(300px,100%)' }}>
      <ScrollArea
        {...options}
        aria-label="Versions"
        viewportRef={viewport}
        height={heightMode === 'fixed' ? height : undefined}
        maxHeight={
          heightMode === 'maximum' ? maxHeight : heightMode === 'auto' ? 'none' : undefined
        }
        orientation={
          orientation === 'vertical' || orientation === 'horizontal' ? orientation : 'both'
        }
        style={{ width: 'min(300px, 100%)' }}
      >
        {Array.from({ length: orientation === 'horizontal' ? 1 : 20 }, (_, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              minWidth: orientation === 'vertical' ? 0 : 460,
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
      {showScrollAction && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => viewport.current?.scrollTo({ top: 0, left: 0 })}
        >
          Scroll to start
        </Button>
      )}
    </div>
  )
}
