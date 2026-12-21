import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatusDot } from './status-dot'
import { Avatar, AvatarStatus, AvatarFallback } from '../avatar/avatar'
import { Badge } from '../badge/badge'
it('labels standalone status and hides decoration beside text', () => {
  render(
    <>
      <Avatar size="xs">
        <AvatarFallback>AK</AvatarFallback>
        <AvatarStatus aria-label="Online" variant="success" pulse motion={false} />
      </Avatar>
      <Badge size="xs" shape="pill" appearance="outline">
        <StatusDot />
        Idle
      </Badge>
    </>,
  )
  expect(screen.getByRole('img', { name: 'Online' })).toHaveClass('absolute', 'bottom-0')
  expect(screen.getByText('AK').parentElement).toHaveClass('size-6')
  expect(document.querySelector('.k-dot-pulse')).toBeNull()
  expect(screen.getByText('Idle').firstElementChild).toHaveAttribute('aria-hidden', 'true')
})
