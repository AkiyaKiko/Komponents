import { DescriptionList, DescriptionItem } from './description-list'
import type { DescriptionListProps } from './description-list'
import { Badge } from '../badge/badge'
export function DescriptionListExample({
  file = 'overview.pdf',
  label = 'Document',
  truncate = false,
  itemPlaceholder = 'Not provided',
  customPlaceholder = false,
  ...options
}: DescriptionListProps & {
  file?: string
  label?: string
  truncate?: boolean
  itemPlaceholder?: string
  customPlaceholder?: boolean
} = {}) {
  return (
    <DescriptionList {...options} style={{ width: 'min(580px,100%)' }}>
      <DescriptionItem label="Version">2.1</DescriptionItem>
      <DescriptionItem
        label={label}
        truncate={truncate}
        placeholder={customPlaceholder ? itemPlaceholder : undefined}
      >
        {file}
      </DescriptionItem>
      <DescriptionItem label="Comments">{0}</DescriptionItem>
      <DescriptionItem label="Status">
        <Badge variant="success">Published</Badge>
      </DescriptionItem>
    </DescriptionList>
  )
}
