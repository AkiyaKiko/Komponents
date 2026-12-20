import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './accordion'
import type { MotionProps } from '../../lib/motion'
export function AccordionExample({
  multiple = false,
  collapsible = true,
  defaultPanel = 'one',
  ...options
}: MotionProps & { multiple?: boolean; collapsible?: boolean; defaultPanel?: string } = {}) {
  return (
    <Accordion
      {...options}
      {...(multiple
        ? { type: 'multiple' as const, defaultValue: [defaultPanel] }
        : { type: 'single' as const, collapsible, defaultValue: defaultPanel })}
      style={{ width: 260 }}
    >
      <AccordionItem value="one">
        <AccordionTrigger>What is included?</AccordionTrigger>
        <AccordionContent>Editable React source files.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>Can I customize it?</AccordionTrigger>
        <AccordionContent>Yes, edit the classes directly.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
