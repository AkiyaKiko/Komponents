import { Avatar, AvatarImage, AvatarFallback } from './avatar'
import type { MotionProps } from '../../lib/motion'
export function AvatarExample(options: MotionProps = {}) {
  return (
    <Avatar {...options}>
      <AvatarImage alt="Akiya" src="" />
      <AvatarFallback>AK</AvatarFallback>
    </Avatar>
  )
}
