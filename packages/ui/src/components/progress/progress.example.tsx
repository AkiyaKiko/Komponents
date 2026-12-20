import { Progress } from './progress'
import type { ProgressProps } from './progress'
export function ProgressExample({
  valueFormat = 'percent',
  ...options
}: ProgressProps & { valueFormat?: string }) {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        paddingTop: 40,
      }}
    >
      <Progress
        {...options}
        formatValue={
          valueFormat === 'percent'
            ? undefined
            : (value, max) => (valueFormat === 'number' ? String(value) : value + ' / ' + max)
        }
        aria-label="Upload"
      />
    </div>
  )
}
