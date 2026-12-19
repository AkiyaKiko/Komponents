import { Section } from './section'
import type { SectionProps } from './section'
export function SectionExample(options: SectionProps = {}) {
  return (
    <Section {...options} aria-label="About">
      <strong>About</strong>
      <span>Independent designer and developer.</span>
    </Section>
  )
}
