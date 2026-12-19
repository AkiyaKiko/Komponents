import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './accordion'
import type { MotionProps } from '../../lib/motion'
export function AccordionExample(options: MotionProps = {}) {
  return (
    <Accordion {...options} type="single" collapsible defaultValue="one" style={{ width: 260 }}>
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
