'use client'
import type { ComponentProps } from 'react'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { CopyButton } from '../copy-button/copy-button.js'
export type CodeBlockProps = MotionProps &
  Pick<ComponentProps<'div'>, 'className'> & {
    code: string
    language?: string
    copy?: boolean
    numbers?: boolean
    wrap?: boolean
  }
export function CodeBlock({
  code,
  language = 'Code',
  copy = true,
  numbers,
  wrap,
  className,
  ...motion
}: CodeBlockProps) {
  return (
    <div
      {...motionProps(motion)}
      className={cn(
        'komponents rounded-lg overflow-hidden bg-muted text-foreground text-sm border border-solid border-border max-w-full w-96',
        className,
      )}
    >
      <div className="komponents flex items-center justify-between px-4 py-2 bg-card">
        {language}
        {copy && <CopyButton text={code} />}
      </div>
      <pre
        className={cn(
          'komponents k-scroll overflow-auto p-4 m-0 leading-6',
          wrap && 'whitespace-pre-wrap break-all',
        )}
      >
        <code>
          {code.split('\n').map((line, i) => (
            <span className="komponents block" key={i}>
              {numbers && (
                <span aria-hidden className="komponents select-none text-muted-foreground mr-4">
                  {i + 1}
                </span>
              )}
              {line || '\u200b'}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
