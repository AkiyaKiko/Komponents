import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs'
import type { MotionProps } from '../../lib/motion'
export function TabsExample({
  defaultValue = 'account',
  loop = true,
  ...options
}: MotionProps & {
  defaultValue?: string
  loop?: boolean
  stableSize?: boolean
  activationMode?: 'manual' | 'automatic'
  orientation?: 'horizontal' | 'vertical'
} = {}) {
  return (
    <Tabs defaultValue={defaultValue} {...options} style={{ width: 'min(320px,100%)' }}>
      <TabsList loop={loop} aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="privacy">Privacy</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your profile.</TabsContent>
      <TabsContent value="privacy">
        Choose who can see your work and send you a message.
      </TabsContent>
    </Tabs>
  )
}
