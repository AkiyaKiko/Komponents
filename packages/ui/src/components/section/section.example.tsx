import { Section } from './section'
import type { MotionProps } from '../../lib/motion'
export function SectionExample(options: MotionProps = {}) {
  return (
    <Section {...options} aria-label="About">
      <h3>About</h3>Independent designer and developer.
    </Section>
  )
}
