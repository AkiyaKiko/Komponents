import { Button, motionPresets, type ButtonProps, type MotionProps } from '@komponents/ui'
import { ArrowRight, Download, Heart, Mail, MousePointerClick, Plus } from 'lucide-react'
import { defineDemo, type Entry, type Props } from '../registry/types'
import {
  buttonEffectsControls,
  buttonEffectsDefaults,
  attributes,
  child,
  disabledControl,
  sizeControl,
  snippet,
} from './common'

export const icons = { Plus, ArrowRight, Download, Heart, Mail }

const baseButton = defineDemo({
  id: 'button',
  title: 'Button',
  category: 'Actions',
  icon: MousePointerClick,
  description: 'Hover and click to try the effects. Choose Corners for an open frame.',
  controls: {
    label: { type: 'text', label: 'Label', description: 'Text passed as the button’s children.' },
    variant: {
      type: 'select',
      label: 'Variant',
      options: [
        'primary',
        'secondary',
        'outline',
        'ghost',
        'destructive',
        'link',
        'corners',
        'soft',
      ],
      description: 'Sets the visual emphasis of the action.',
    },
    size: { ...sizeControl, options: ['sm', 'md', 'lg', 'icon'] },
    ...buttonEffectsControls,
    icon: {
      type: 'select',
      label: 'Icon',
      options: ['None', 'Plus', 'ArrowRight', 'Download', 'Heart', 'Mail'],
      description: 'An optional icon composed inside the button.',
    },
    disabled: disabledControl,
    loading: {
      type: 'boolean',
      label: 'Loading',
      description: 'Shows a spinner and prevents repeated clicks.',
    },
  },
  defaults: {
    label: 'Create project',
    variant: 'primary',
    size: 'md',
    icon: 'Plus',
    ...buttonEffectsDefaults,
    disabled: false,
    loading: false,
  },
  preview: (props, options) => <Button {...buttonProps(props)} {...options} />,
  code: (props) => {
    const { jsx, name } = buttonSource(props, 'Button')
    return snippet('Button', jsx, name)
  },
})

function buttonProps({ label: raw, icon, ...props }: Props) {
  const label = String(raw)
  const Icon = props.loading
    ? null
    : icon === 'None'
      ? props.size === 'icon'
        ? Plus
        : null
      : icons[icon as keyof typeof icons]
  return {
    ...props,
    'aria-label':
      props.size === 'icon' ? label.trim() || 'Action' : label.trim() ? undefined : 'Action',
    children: (
      <>
        {Icon && <Icon size={18} aria-hidden />}
        {props.size !== 'icon' && label}
      </>
    ),
  }
}
function buttonSource({ label: raw, icon, ...props }: Props, tag: string) {
  const label = String(raw)
  const name = props.loading
    ? undefined
    : icon === 'None'
      ? props.size === 'icon'
        ? 'Plus'
        : undefined
      : String(icon)
  const fallback =
    props.size === 'icon'
      ? attributes({ 'aria-label': label.trim() || 'Action' })
      : label.trim()
        ? ''
        : ' aria-label="Action"'
  return {
    name,
    jsx:
      '<' +
      tag +
      attributes(props) +
      fallback +
      '>\n' +
      (name ? '  <' + name + ' size={18} aria-hidden />\n' : '') +
      '  ' +
      (props.size === 'icon' ? '' : child(label)) +
      '\n</' +
      tag +
      '>',
  }
}

type Slot = 'trigger' | 'primary' | 'secondary'
type Actions = Partial<Record<Slot, string>>
const actionControls: Entry['controls'] = {
  ...baseButton.controls,
  motion: {
    type: 'select',
    label: 'Enter motion',
    options: ['none', ...motionPresets],
    description: 'Animate this button when it mounts.',
  },
  exitMotion: {
    type: 'select',
    label: 'Exit motion',
    options: motionPresets,
    description: 'Animate the action on exit.',
  },
  motionDuration: {
    type: 'number',
    label: 'Duration (ms)',
    min: 0,
    max: 5000,
    description: 'Button animation duration.',
  },
}

// Keep the same controls, icon logic and accessible names in standalone and composed examples.
type ButtonDemo = Omit<Entry, 'preview'> & {
  preview: (
    props: Props,
    options: MotionProps,
    parts: Partial<Record<`${Slot}Button`, ButtonProps>>,
  ) => React.ReactNode
}
export function withButtons(entry: ButtonDemo, actions: Actions): Entry {
  const controls = { ...entry.controls }
  const defaults = { ...entry.defaults }
  const slots = Object.keys(actions) as Slot[]
  for (const slot of slots) {
    const variant =
      slot === 'primary' ? (entry.id === 'alert-dialog' ? 'destructive' : 'primary') : 'outline'
    const initial: Props = {
      ...baseButton.defaults,
      variant,
      label: actions[slot]!,
      icon: 'None',
      motion: 'none',
      exitMotion: 'fade',
      motionDuration: 320,
    }
    for (const [key, control] of Object.entries(actionControls)) {
      const id = slot + '.' + key
      controls[id] = {
        ...control,
        label: slot[0]!.toUpperCase() + slot.slice(1) + ' ' + control.label.toLowerCase(),
      }
      defaults[id] = initial[key]!
    }
  }
  function split(values: Props) {
    const base = { ...values }
    const buttons: Record<string, Props> = {}
    for (const slot of slots) {
      const props: Props = {}
      for (const key of Object.keys(actionControls)) {
        const id = slot + '.' + key
        props[key] = base[id]!
        delete base[id]
      }
      if (props.motion === 'none') {
        delete props.motion
        delete props.exitMotion
        delete props.motionDuration
      }
      buttons[slot + 'Button'] = props
    }
    return { base, buttons }
  }
  return {
    ...entry,
    controls,
    defaults,
    buttonSlots: slots,
    preview(values, options) {
      const { base, buttons } = split(values)
      const parts = Object.fromEntries(
        Object.entries(buttons).map(([slot, props]) => [slot, buttonProps(props)]),
      )
      return entry.preview(base, options, parts)
    },
    code(values) {
      const { base, buttons } = split(values)
      const imports = new Set<string>()
      const source = entry
        .code(base)
        .replace(
          /( *)<(\w+)\s+[^<>]*?\{\.\.\.(\w+Button)\}([^<>]*)\/>/g,
          (_match, indent, tag, slot, extra) => {
            const { jsx, name } = buttonSource(buttons[slot]!, tag)
            if (name) imports.add(name)
            return (
              indent +
              jsx
                .replace('<' + tag, () => '<' + tag + extra.trimEnd())
                .replaceAll('\n', '\n' + indent)
            )
          },
        )
      return imports.size
        ? source.replace(
            /^('use client'\r?\n)?/,
            (_, directive) =>
              (directive ?? '') +
              'import { ' +
              [...imports].join(', ') +
              ' } from "lucide-react"\n',
          )
        : source
    },
  }
}

export const button: Entry = {
  ...baseButton,
  controls: {
    ...baseButton.controls,
    asChild: {
      type: 'boolean',
      label: 'Render as link',
      description: 'Style a native link with Button.',
    },
  },
  defaults: { ...baseButton.defaults, asChild: false },
  preview: ({ asChild, ...values }, options) => {
    const props = buttonProps(values)
    return asChild ? (
      <Button {...props} {...options} asChild>
        <a href="#badge">{props.children}</a>
      </Button>
    ) : (
      baseButton.preview(values, options)
    )
  },
  code: ({ asChild, ...values }) => {
    const source = baseButton.code(values)
    return asChild
      ? source
          .replace('<Button', '<Button asChild')
          .replace('>\n', '>\n  <a href="#badge">')
          .replace('\n</Button>', '</a>\n</Button>')
      : source
  },
}
