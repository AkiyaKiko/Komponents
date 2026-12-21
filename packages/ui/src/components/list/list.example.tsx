'use client'
import { useState } from 'react'
import { List, ListItem } from './list'
import type { ListProps } from './list'
import { Avatar, AvatarFallback } from '../avatar/avatar'
import { StatusDot } from '../status-dot/status-dot'
import { Badge } from '../badge/badge'
import { Button } from '../button/button'
import { Empty } from '../empty/empty'
import { ScrollArea } from '../scroll-area/scroll-area'
export function ListExample({
  title = 'Design system',
  description = 'Updated today',
  leading = 'avatar',
  trailing = 'badge',
  interaction = 'display',
  truncate = false,
  selected = true,
  disabled = false,
  empty = false,
  ...options
}: ListProps & {
  title?: string
  description?: string
  leading?: string
  trailing?: string
  interaction?: string
  truncate?: boolean
  selected?: boolean
  disabled?: boolean
  empty?: boolean
} = {}) {
  const [result, setResult] = useState('')
  if (empty) return <Empty size="compact" title="No items" />
  return (
    <ScrollArea
      variant="plain"
      orientation="vertical"
      maxHeight={260}
      style={{ width: 'min(390px,100%)' }}
    >
      <List {...options}>
        <ListItem
          title={title}
          description={description}
          selected={selected}
          disabled={disabled}
          truncate={truncate}
          href={interaction === 'link' ? '#card' : undefined}
          onClick={interaction === 'button' ? () => setResult('Opened item') : undefined}
          leading={
            leading === 'avatar' ? (
              <Avatar size="sm">
                <AvatarFallback>{title.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            ) : leading === 'status' ? (
              <StatusDot aria-label="Available" variant="success" />
            ) : null
          }
          trailing={
            trailing === 'badge' ? (
              <Badge size="xs" shape="pill" variant="primary">
                New
              </Badge>
            ) : trailing === 'button' ? (
              <Button size="sm" variant="soft" onClick={() => setResult('Saved item')}>
                Save
              </Button>
            ) : null
          }
        />
        <ListItem title="Release notes" description="Updated yesterday" />
        <ListItem title="Archive" description="Last month" />
      </List>
      <output>{result}</output>
    </ScrollArea>
  )
}
