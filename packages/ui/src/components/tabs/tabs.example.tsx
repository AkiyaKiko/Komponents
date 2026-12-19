import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs'
import type { MotionProps } from '../../lib/motion'
export function TabsExample(options: MotionProps = {}) {
  return (
    <Tabs defaultValue="account">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="privacy">Privacy</TabsTrigger>
      </TabsList>
      <TabsContent {...options} value="account">
        Manage your profile.
      </TabsContent>
      <TabsContent {...options} value="privacy">
        Choose who can see your work.
      </TabsContent>
    </Tabs>
  )
}
