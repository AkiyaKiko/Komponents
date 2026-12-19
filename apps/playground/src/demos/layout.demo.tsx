import { Card, Container, Grid, Stack } from '@komponents/ui'
import { Grid2x2, Layers, SquareDashed } from 'lucide-react'
import { defineDemo } from '../registry/types'
import {
  attributes,
  gapControl,
  justifyControl,
  alignControl,
  layoutControls,
  layoutDefaults,
  snippet,
} from './common'

export const container = defineDemo({
  id: 'container',
  title: 'Container',
  category: 'Layout',
  icon: SquareDashed,
  description: 'Centers content with a maximum width and consistent side padding.',
  controls: {
    ...layoutControls,
    size: {
      type: 'select',
      label: 'Size',
      options: ['sm', 'md', 'lg', 'full'],
      description: 'Limits the content width to 40rem, 60rem, 75rem or 100%.',
    },
    gutter: {
      type: 'select',
      label: 'Gutter',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Applies equal padding on both sides.',
    },
  },
  defaults: { ...layoutDefaults, size: 'sm', gutter: 'md' },
  preview: (props, options) => (
    <Container
      {...props}
      {...options}
      style={{ outline: '1px dashed var(--komponents-ring)', minHeight: 158 }}
    >
      <Card padding="sm">Overview</Card>
      <Card padding="sm">Activity</Card>
    </Container>
  ),
  code: (props) =>
    snippet(
      'Container, Card',
      '<Container' +
        attributes(props) +
        '>\n  <Card padding="sm">Overview</Card><Card padding="sm">Activity</Card>\n</Container>',
    ),
})

const items = (count: number) =>
  Array.from({ length: count }, (_, i) => (
    <Card key={i} padding="sm">
      {i + 1}
    </Card>
  ))
function layoutCode(name: string, props: Parameters<typeof attributes>[0], count: number) {
  return snippet(
    name + ', Card',
    '<' +
      name +
      attributes(props) +
      '>\n  {[' +
      Array.from({ length: count }, (_, i) => i + 1).join(', ') +
      '].map(n => (\n    <Card key={n} padding="sm">{n}</Card>\n  ))}\n</' +
      name +
      '>',
  )
}

export const stack = defineDemo({
  id: 'stack',
  title: 'Stack',
  category: 'Layout',
  icon: Layers,
  description: 'Arranges children in a row or column with even spacing.',
  controls: {
    justify: justifyControl,
    direction: {
      type: 'select',
      label: 'Direction',
      options: ['vertical', 'horizontal'],
      segmented: true,
      description: 'Sets the main axis of the stack.',
    },
    align: {
      type: 'select',
      label: 'Alignment',
      options: ['start', 'center', 'end', 'stretch'],
      description: 'Aligns children along the cross axis.',
    },
    gap: gapControl,
  },
  defaults: { justify: 'start', direction: 'vertical', align: 'stretch', gap: 'sm' },
  preview: (props, options) => (
    <Stack {...props} {...options} style={{ width: 'min(320px,100%)', minHeight: 150 }}>
      {items(3)}
    </Stack>
  ),
  code: (props) => layoutCode('Stack', props, 3),
})

export const grid = defineDemo({
  id: 'grid',
  title: 'Grid',
  category: 'Layout',
  icon: Grid2x2,
  description: 'Organizes children into equal-width columns.',
  controls: {
    align: alignControl,
    justify: { ...alignControl, label: 'Justify items' },
    columns: {
      type: 'select',
      label: 'Columns',
      options: [1, 2, 3, 4],
      segmented: true,
      description: 'Sets the number of equal columns.',
    },
    gap: gapControl,
  },
  defaults: { align: 'stretch', justify: 'stretch', columns: 3, gap: 'md' },
  preview: (props, options) => (
    <Grid {...props} {...options} style={{ width: 'min(400px,100%)' }}>
      {items(6)}
    </Grid>
  ),
  code: (props) => layoutCode('Grid', props, 6),
})
