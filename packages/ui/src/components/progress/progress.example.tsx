import { Progress } from './progress'
import type { ProgressProps } from './progress'
export function ProgressExample(options: ProgressProps) {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        paddingTop: 40,
      }}
    >
      <Progress {...options} aria-label="Upload" />
    </div>
  )
}
