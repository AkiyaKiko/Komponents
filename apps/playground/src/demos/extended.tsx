import {
  dialogLayoutDefaults,
  dialogLayoutArgs,
} from '../../../../packages/ui/src/lib/dialog-layout.example'
import { layoutControls, layoutDefaults } from './common'
import { PageProgressExample } from '../../../../packages/ui/src/components/page-progress/page-progress.example'
import type { SkeletonProps } from '@komponents/ui'
import {
  Text,
  Type,
  ListFilter,
  Minus,
  RectangleHorizontal,
  Keyboard,
  Columns2,
  PanelTop,
  Group,
  ScrollText,
  LoaderCircle,
  Ratio,
  CircleAlert,
  ChartNoAxesColumn,
  TextCursorInput,
  SquareCheck,
  ToggleLeft,
  CircleDot,
  SlidersHorizontal,
  Bold,
  AlignLeft,
  CircleUser,
  PanelsTopLeft,
  ListCollapse,
  ChevronsUpDown,
  Table2,
  ChevronRight,
  Ellipsis,
  AppWindow,
  PanelRight,
  TriangleAlert,
  Menu,
  MousePointer2,
  MessageSquare,
  Contact,
  MessageCircle,
  Loader,
  Star,
} from 'lucide-react'
import type { Entry } from '../registry/types'
import { TextareaExample } from '../../../../packages/ui/src/components/textarea/textarea.example'
import { LabelExample } from '../../../../packages/ui/src/components/label/label.example'
import { SeparatorExample } from '../../../../packages/ui/src/components/separator/separator.example'
import { SkeletonExample } from '../../../../packages/ui/src/components/skeleton/skeleton.example'
import { KbdExample } from '../../../../packages/ui/src/components/kbd/kbd.example'
import { InlineExample } from '../../../../packages/ui/src/components/inline/inline.example'
import { SectionExample } from '../../../../packages/ui/src/components/section/section.example'
import { ButtonGroupExample } from '../../../../packages/ui/src/components/button-group/button-group.example'
import { ScrollAreaExample } from '../../../../packages/ui/src/components/scroll-area/scroll-area.example'
import { SpinnerExample } from '../../../../packages/ui/src/components/spinner/spinner.example'
import { AspectRatioExample } from '../../../../packages/ui/src/components/aspect-ratio/aspect-ratio.example'
import { AlertExample } from '../../../../packages/ui/src/components/alert/alert.example'
import { ProgressExample } from '../../../../packages/ui/src/components/progress/progress.example'
import { FieldExample } from '../../../../packages/ui/src/components/field/field.example'
import { CheckboxExample } from '../../../../packages/ui/src/components/checkbox/checkbox.example'
import { SwitchExample } from '../../../../packages/ui/src/components/switch/switch.example'
import { RadioGroupExample } from '../../../../packages/ui/src/components/radio-group/radio-group.example'
import { SliderExample } from '../../../../packages/ui/src/components/slider/slider.example'
import { ToggleExample } from '../../../../packages/ui/src/components/toggle/toggle.example'
import { ToggleGroupExample } from '../../../../packages/ui/src/components/toggle-group/toggle-group.example'
import { AvatarExample } from '../../../../packages/ui/src/components/avatar/avatar.example'
import { TabsExample } from '../../../../packages/ui/src/components/tabs/tabs.example'
import { AccordionExample } from '../../../../packages/ui/src/components/accordion/accordion.example'
import { CollapsibleExample } from '../../../../packages/ui/src/components/collapsible/collapsible.example'
import { TableExample } from '../../../../packages/ui/src/components/table/table.example'
import { BreadcrumbExample } from '../../../../packages/ui/src/components/breadcrumb/breadcrumb.example'
import { PaginationExample } from '../../../../packages/ui/src/components/pagination/pagination.example'
import { DialogExample } from '../../../../packages/ui/src/components/dialog/dialog.example'
import { SheetExample } from '../../../../packages/ui/src/components/sheet/sheet.example'
import { AlertDialogExample } from '../../../../packages/ui/src/components/alert-dialog/alert-dialog.example'
import { DropdownMenuExample } from '../../../../packages/ui/src/components/dropdown-menu/dropdown-menu.example'
import { ContextMenuExample } from '../../../../packages/ui/src/components/context-menu/context-menu.example'
import { PopoverExample } from '../../../../packages/ui/src/components/popover/popover.example'
import { HoverCardExample } from '../../../../packages/ui/src/components/hover-card/hover-card.example'
import { TooltipExample } from '../../../../packages/ui/src/components/tooltip/tooltip.example'
import { SelectExample } from '../../../../packages/ui/src/components/select/select.example'
import { IconButtonExample } from '../../../../packages/ui/src/components/icon-button/icon-button.example'
const examples = import.meta.glob('../../../../packages/ui/src/components/*/*.example.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
function example(id: string) {
  return examples[
    '../../../../packages/ui/src/components/' + id + '/' + id + '.example.tsx'
  ]!.replace(/import type \{ [\w, ]+Props \} from .*\r?\n/g, '')
    .replace('../label/label', '@/components/ui/label')
    .replace(/Example\([^)]*\)/, 'Example()')
    .replace("'./" + id + "'", "'@/components/ui/" + id + "'")
    .trim()
}
function configuredExample(id: string, props: string) {
  if (id === 'skeleton')
    return example(id).replace(
      /effect=\{effect\}\s+direction=\{direction\}\s+cycleDuration=\{cycleDuration\}/g,
      props,
    )
  return example(id).replace(/\{\.\.\.options\}/g, props + ' {...options}')
}
const cycle = {
  type: 'number',
  label: 'Cycle (ms)',
  description: 'Duration of one loop.',
  min: 100,
} as const
function choice(label: string, options: readonly string[]) {
  return { label, options, type: 'select' as const, description: label }
}
function flag(label: string) {
  return { label, type: 'boolean' as const, description: label }
}
function numeric(label: string, min: number, max?: number) {
  return { label, type: 'number' as const, description: label, min, max }
}
const dialogControls = {
  textAlign: choice('Text alignment', dialogLayoutArgs.textAlign.options),
  textDirection: choice('Text direction', dialogLayoutArgs.textDirection.options),
  textItems: choice('Text items', dialogLayoutArgs.textItems.options),
  textJustify: choice('Text justify', dialogLayoutArgs.textJustify.options),
  textGap: choice('Text gap', dialogLayoutArgs.textGap.options),
  buttonDirection: choice('Button direction', dialogLayoutArgs.buttonDirection.options),
  buttonAlign: choice('Button alignment', dialogLayoutArgs.buttonAlign.options),
  buttonJustify: choice('Button justify', dialogLayoutArgs.buttonJustify.options),
  buttonGap: choice('Button gap', dialogLayoutArgs.buttonGap.options),
}
const placement = choice('Position', [
  'center',
  'top',
  'bottom',
  'left',
  'right',
  'top-left',
  'top-right',
  'bottom-left',
  'bottom-right',
])
const side = choice('Side', ['top', 'right', 'bottom', 'left'])
const popup = {
  side,
  align: choice('Alignment', ['start', 'center', 'end']),
  arrow: flag('Arrow'),
  sideOffset: numeric('Trigger gap (px)', 0, 48),
}
const popupDefaults = { side: 'bottom', align: 'center', arrow: true, sideOffset: 6 }
function usage(id: string, props: Entry['defaults']) {
  let source = example(id)
  const fields: string[] = []
  for (const [key, value] of Object.entries(props)) {
    if (
      ['dialog', 'alert-dialog', 'sheet'].includes(id) &&
      Object.hasOwn(dialogLayoutDefaults, key)
    ) {
      source = source.replace('{' + key + '}', JSON.stringify(value))
    } else if (['openDelay', 'closeDelay', 'delayDuration'].includes(key)) {
      source = source.replace('{' + key + '}', '{' + value + '}')
    } else {
      fields.push(
        key + '=' + (typeof value === 'string' ? JSON.stringify(value) : '{' + value + '}'),
      )
    }
  }
  return source.replace('{...options}', fields.join(' ') + ' {...options}')
}
export const extended: Entry[] = [
  {
    id: 'textarea',
    title: 'Textarea',
    category: 'Forms',
    icon: Text,
    description: 'Collects a longer message across several lines.',
    controls: {},
    defaults: {},
    preview: (_, options) => <TextareaExample {...options} />,
    code: () => example('textarea'),
  },
  {
    id: 'label',
    title: 'Label',
    category: 'Forms',
    icon: Type,
    description: 'Associates a caption with a form control.',
    controls: {},
    defaults: {},
    preview: (_, options) => <LabelExample {...options} />,
    code: () => example('label'),
  },
  {
    id: 'select',
    title: 'Select',
    category: 'Forms',
    icon: ListFilter,
    description: 'Choose a language with a themed native form control.',
    controls: { disabled: flag('Disabled') },
    defaults: { disabled: false },
    preview: (props, options) => <SelectExample {...props} {...options} />,
    code: (props) => usage('select', props),
  },
  {
    id: 'separator',
    title: 'Separator',
    category: 'Layout',
    icon: Minus,
    description: 'Divides related sections horizontally or vertically.',
    controls: {},
    defaults: {},
    preview: (_, options) => <SeparatorExample {...options} />,
    code: () => example('separator'),
  },
  {
    id: 'skeleton',
    title: 'Skeleton',
    category: 'Feedback',
    icon: RectangleHorizontal,
    description: 'Enable Motion to preview shimmer and wave effects while content loads.',
    controls: {
      effect: {
        type: 'select',
        label: 'Effect',
        options: ['shimmer', 'wave'],
        segmented: true,
        description: 'Enable Motion to play the effect.',
      },
      direction: {
        type: 'select',
        label: 'Direction',
        options: [
          'left-to-right',
          'right-to-left',
          'top-to-bottom',
          'bottom-to-top',
          'down-right',
          'down-left',
          'up-right',
          'up-left',
        ],
        description: 'Direction of the highlight.',
      },
      cycleDuration: cycle,
    },
    defaults: { effect: 'shimmer', direction: 'left-to-right', cycleDuration: 1500 },
    preview: ({ direction, effect, cycleDuration }, options) => (
      <SkeletonExample
        direction={direction as SkeletonProps['direction']}
        effect={effect as 'shimmer' | 'wave'}
        cycleDuration={Number(cycleDuration)}
        {...options}
      />
    ),
    code: ({ direction, effect, cycleDuration }) =>
      configuredExample(
        'skeleton',
        'effect="' +
          effect +
          '" direction="' +
          direction +
          '" cycleDuration={' +
          cycleDuration +
          '}',
      ),
  },
  {
    id: 'kbd',
    title: 'Kbd',
    category: 'Data display',
    icon: Keyboard,
    description: 'Displays a keyboard shortcut.',
    controls: {},
    defaults: {},
    preview: (_, options) => <KbdExample {...options} />,
    code: () => example('kbd'),
  },
  {
    id: 'inline',
    title: 'Inline',
    category: 'Layout',
    icon: Columns2,
    description: 'Wraps items in a horizontal row.',
    controls: { ...layoutControls },
    defaults: { ...layoutDefaults, direction: 'horizontal', align: 'center' },
    preview: (props, options) => <InlineExample {...props} {...options} />,
    code: (props) => usage('inline', props),
  },
  {
    id: 'section',
    title: 'Section',
    category: 'Layout',
    icon: PanelTop,
    description: 'Groups content in a semantic page section.',
    controls: { ...layoutControls },
    defaults: { ...layoutDefaults },
    preview: (props, options) => <SectionExample {...props} {...options} />,
    code: (props) => usage('section', props),
  },
  {
    id: 'button-group',
    title: 'ButtonGroup',
    category: 'Actions',
    icon: Group,
    description: 'Groups related actions in a compact toolbar.',
    controls: {},
    defaults: {},
    preview: (_, options) => <ButtonGroupExample {...options} />,
    code: () => example('button-group'),
  },
  {
    id: 'scroll-area',
    title: 'ScrollArea',
    category: 'Layout',
    icon: ScrollText,
    description: 'Keeps a long list within a bounded area.',
    controls: {},
    defaults: {},
    preview: (_, options) => <ScrollAreaExample {...options} />,
    code: () => example('scroll-area'),
  },
  {
    id: 'spinner',
    title: 'Spinner',
    category: 'Feedback',
    icon: LoaderCircle,
    description: 'Announces a pending operation.',
    controls: {
      variant: {
        type: 'select',
        label: 'Variant',
        options: ['ring', 'dots', 'pulse', 'orbit'],
        description: 'Orbit speeds up at the bottom of its path.',
      },
      cycleDuration: cycle,
    },
    defaults: { variant: 'ring', cycleDuration: 1000 },
    preview: ({ variant, cycleDuration }, options) => (
      <SpinnerExample
        variant={variant as 'ring' | 'dots' | 'pulse' | 'orbit'}
        cycleDuration={Number(cycleDuration)}
        {...options}
      />
    ),
    code: ({ variant, cycleDuration }) =>
      configuredExample(
        'spinner',
        'variant="' + variant + '" cycleDuration={' + cycleDuration + '}',
      ),
  },
  {
    id: 'aspect-ratio',
    title: 'AspectRatio',
    category: 'Layout',
    icon: Ratio,
    description: 'Keeps media at a consistent width-to-height ratio.',
    controls: {},
    defaults: {},
    preview: (_, options) => <AspectRatioExample {...options} />,
    code: () => example('aspect-ratio'),
  },
  {
    id: 'alert',
    title: 'Alert',
    category: 'Feedback',
    icon: CircleAlert,
    description: 'Presents an inline status or warning.',
    controls: { variant: choice('Variant', ['info', 'success', 'warning', 'destructive']) },
    defaults: { variant: 'success' },
    preview: (props, options) => <AlertExample {...props} {...options} />,
    code: (props) => usage('alert', props),
  },
  {
    id: 'page-progress',
    title: 'PageProgress',
    category: 'Feedback',
    icon: Loader,
    description:
      'Start and finish a simulated route change. Keep the bar mounted in your app shell.',
    controls: {
      automatic: flag('Automatic progress'),
      value: numeric('Manual progress (%)', 0, 100),
      height: numeric('Height (px)', 1, 20),
      color: choice('Color', ['#6266c1', '#e43c55', '#158467', '#ea8625']),
      glow: flag('Glow'),
      delay: numeric('Start delay (ms)', 0, 3000),
      trickleInterval: numeric('Update interval (ms)', 0, 3000),
      finishDuration: numeric('Finish time (ms)', 0, 3000),
    },
    defaults: {
      automatic: true,
      value: 45,
      height: 3,
      color: '#6266c1',
      glow: true,
      delay: 120,
      trickleInterval: 240,
      finishDuration: 300,
    },
    preview: ({ automatic, value, ...props }, options) => (
      <PageProgressExample {...props} value={automatic ? undefined : Number(value)} {...options} />
    ),
    code: ({ automatic, value, ...props }) =>
      usage('page-progress', automatic ? props : { ...props, value: value! }),
  },
  {
    id: 'progress',
    title: 'Progress',
    category: 'Feedback',
    icon: ChartNoAxesColumn,
    description: 'Choose Circle to set a radius, sweep angle and fill direction.',
    controls: {
      value: numeric('Value', 0),
      max: numeric('Maximum', 1),
      showValue: flag('Value bubble'),
      shape: choice('Shape', ['line', 'circle', 'semicircle']),
      radius: numeric('Radius (px)', 1, 240),
      angle: numeric('Angle (°)', 0, 360),
      direction: choice('Direction', ['clockwise', 'counterclockwise']),
      thickness: numeric('Thickness', 2, 24),
      effect: choice('Fill effect', ['none', 'flow', 'shimmer', 'fluid']),
      cycleDuration: cycle,
    },
    defaults: {
      value: 65,
      max: 100,
      showValue: true,
      shape: 'line',
      radius: 64,
      angle: 360,
      direction: 'clockwise',
      thickness: 9,
      effect: 'shimmer',
      cycleDuration: 1600,
    },
    preview: (props, options) => (
      <ProgressExample value={Number(props.value)} {...props} {...options} />
    ),
    code: ({ angle, radius, direction, ...props }) =>
      usage(
        'progress',
        props.shape === 'line'
          ? props
          : {
              ...props,
              radius: radius!,
              direction: direction!,
              ...(props.shape === 'circle' ? { angle: angle! } : {}),
            },
      ),
  },
  {
    id: 'field',
    title: 'Field',
    category: 'Forms',
    icon: TextCursorInput,
    description: 'Combines a label, help text and validation feedback.',
    controls: {},
    defaults: {},
    preview: (_, options) => <FieldExample {...options} />,
    code: () => example('field'),
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    category: 'Forms',
    icon: SquareCheck,
    description: 'Toggles a value with an optional indeterminate state.',
    controls: {},
    defaults: {},
    preview: (_, options) => <CheckboxExample {...options} />,
    code: () => example('checkbox'),
  },
  {
    id: 'switch',
    title: 'Switch',
    category: 'Forms',
    icon: ToggleLeft,
    description: 'Turns a setting on or off.',
    controls: {},
    defaults: {},
    preview: (_, options) => <SwitchExample {...options} />,
    code: () => example('switch'),
  },
  {
    id: 'radio-group',
    title: 'RadioGroup',
    category: 'Forms',
    icon: CircleDot,
    description: 'Allows a single choice from a list.',
    controls: {},
    defaults: {},
    preview: (_, options) => <RadioGroupExample {...options} />,
    code: () => example('radio-group'),
  },
  {
    id: 'slider',
    title: 'Slider',
    category: 'Forms',
    icon: SlidersHorizontal,
    description: 'Adjusts one or more values along a range.',
    controls: {
      max: { type: 'number', label: 'Maximum', description: 'Upper bound.', min: 1 },
      defaultValue: {
        type: 'number',
        label: 'Default value',
        description: 'Starting value, limited by Maximum.',
        min: 0,
      },
      showValue: {
        type: 'boolean',
        label: 'Value bubble',
        description: 'Show the current value when dragging.',
      },
    },
    defaults: { max: 100, defaultValue: 40, showValue: true },
    preview: ({ max, defaultValue, showValue }, options) => (
      <SliderExample
        key={max + '-' + defaultValue}
        max={Number(max)}
        defaultValue={[Number(defaultValue)]}
        showValue={!!showValue}
        {...options}
      />
    ),
    code: ({ max, defaultValue, showValue }) =>
      configuredExample(
        'slider',
        'max={' + max + '} defaultValue={[' + defaultValue + ']} showValue={' + showValue + '}',
      ),
  },
  {
    id: 'toggle',
    title: 'Toggle',
    category: 'Actions',
    icon: Bold,
    description: 'Keeps an action pressed until it is toggled again.',
    controls: {},
    defaults: {},
    preview: (_, options) => <ToggleExample {...options} />,
    code: () => example('toggle'),
  },
  {
    id: 'toggle-group',
    title: 'ToggleGroup',
    category: 'Actions',
    icon: AlignLeft,
    description: 'Selects one or several related actions.',
    controls: { allowEmpty: flag('Allow empty selection') },
    defaults: { allowEmpty: false },
    preview: (props, options) => <ToggleGroupExample {...props} {...options} />,
    code: (props) => usage('toggle-group', props),
  },
  {
    id: 'avatar',
    title: 'Avatar',
    category: 'Data display',
    icon: CircleUser,
    description: 'Displays a profile image with a fallback.',
    controls: {},
    defaults: {},
    preview: (_, options) => <AvatarExample {...options} />,
    code: () => example('avatar'),
  },
  {
    id: 'tabs',
    title: 'Tabs',
    category: 'Navigation',
    icon: PanelsTopLeft,
    description: 'Switches between related views with arrow keys.',
    controls: {},
    defaults: {},
    preview: (_, options) => <TabsExample {...options} />,
    code: () => example('tabs'),
  },
  {
    id: 'accordion',
    title: 'Accordion',
    category: 'Data display',
    icon: ListCollapse,
    description: 'Expands one or more sections of content.',
    controls: {},
    defaults: {},
    preview: (_, options) => <AccordionExample {...options} />,
    code: () => example('accordion'),
  },
  {
    id: 'collapsible',
    title: 'Collapsible',
    category: 'Data display',
    icon: ChevronsUpDown,
    description: 'Toggles the visibility of extra content.',
    controls: {},
    defaults: {},
    preview: (_, options) => <CollapsibleExample {...options} />,
    code: () => example('collapsible'),
  },
  {
    id: 'table',
    title: 'Table',
    category: 'Data display',
    icon: Table2,
    description:
      'Edit cells and headers, or select rows and columns to work on their intersection. Enter saves and Escape cancels.',
    controls: {
      variant: choice('Style', ['plain', 'striped', 'grid']),
      compact: flag('Compact rows'),
      sortable: flag('Column sorting'),
      filterable: flag('Column filters'),
      editable: flag('Editable cells'),
      editTrigger: choice('Edit on', ['click', 'double-click']),
      multiSelect: flag('Multiple selection'),
      formatting: flag('Highlight and strike'),
      rowActions: flag('Add / delete rows'),
      columnActions: flag('Add / delete columns'),
      deleteEffect: choice('Delete animation', ['none', 'fade', 'slide', 'collapse']),
      deleteDuration: numeric('Delete duration (ms)', 0, 3000),
    },
    defaults: {
      variant: 'striped',
      compact: false,
      sortable: true,
      filterable: true,
      editable: true,
      editTrigger: 'double-click',
      multiSelect: true,
      formatting: true,
      rowActions: true,
      columnActions: true,
      deleteEffect: 'collapse',
      deleteDuration: 300,
    },
    preview: (props, options) => <TableExample {...props} {...options} />,
    code: (props) => usage('table', props),
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    category: 'Navigation',
    icon: ChevronRight,
    description: 'Shows the path to the current page.',
    controls: {},
    defaults: {},
    preview: (_, options) => <BreadcrumbExample {...options} />,
    code: () => example('breadcrumb'),
  },
  {
    id: 'pagination',
    title: 'Pagination',
    category: 'Navigation',
    icon: Ellipsis,
    description: 'Moves between numbered pages.',
    controls: {},
    defaults: {},
    preview: (_, options) => <PaginationExample {...options} />,
    code: () => example('pagination'),
  },
  {
    id: 'dialog',
    title: 'Dialog',
    category: 'Overlays',
    icon: AppWindow,
    description: 'Choose a position, then arrange the text and buttons independently.',
    controls: { position: placement, ...dialogControls },
    defaults: { position: 'center', ...dialogLayoutDefaults },
    preview: (props, options) => <DialogExample {...props} {...options} />,
    code: (props) => usage('dialog', props),
  },
  {
    id: 'sheet',
    title: 'Sheet',
    category: 'Overlays',
    icon: PanelRight,
    description: 'Opens a side panel for secondary tasks.',
    controls: { side, ...dialogControls },
    defaults: { side: 'right', ...dialogLayoutDefaults },
    preview: (props, options) => <SheetExample {...props} {...options} />,
    code: (props) => usage('sheet', props),
  },
  {
    id: 'alert-dialog',
    title: 'AlertDialog',
    category: 'Overlays',
    icon: TriangleAlert,
    description: 'Ask for confirmation with separate text and action layouts.',
    controls: { position: placement, ...dialogControls },
    defaults: { position: 'center', ...dialogLayoutDefaults },
    preview: (props, options) => <AlertDialogExample {...props} {...options} />,
    code: (props) => usage('alert-dialog', props),
  },
  {
    id: 'dropdown-menu',
    title: 'DropdownMenu',
    category: 'Overlays',
    icon: Menu,
    description: 'Opens a menu of keyboard-accessible actions.',
    controls: { ...popup },
    defaults: { ...popupDefaults },
    preview: (props, options) => <DropdownMenuExample {...props} {...options} />,
    code: (props) => usage('dropdown-menu', props),
  },
  {
    id: 'context-menu',
    title: 'ContextMenu',
    category: 'Overlays',
    icon: MousePointer2,
    description: 'Offers actions on right-click or long press.',
    controls: { ...popup },
    defaults: { ...popupDefaults, side: 'right' },
    preview: (props, options) => <ContextMenuExample {...props} {...options} />,
    code: (props) => usage('context-menu', props),
  },
  {
    id: 'popover',
    title: 'Popover',
    category: 'Overlays',
    icon: MessageSquare,
    description: 'Displays contextual content beside a trigger.',
    controls: { ...popup },
    defaults: { ...popupDefaults },
    preview: (props, options) => <PopoverExample {...props} {...options} />,
    code: (props) => usage('popover', props),
  },
  {
    id: 'hover-card',
    title: 'HoverCard',
    category: 'Overlays',
    icon: Contact,
    description: 'Previews information about a link.',
    controls: {
      ...popup,
      openDelay: numeric('Hover delay (ms)', 0, 5000),
      closeDelay: numeric('Close delay (ms)', 0, 5000),
    },
    defaults: { ...popupDefaults, openDelay: 400, closeDelay: 180 },
    preview: (props, options) => <HoverCardExample {...props} {...options} />,
    code: (props) => usage('hover-card', props),
  },
  {
    id: 'tooltip',
    title: 'Tooltip',
    category: 'Overlays',
    icon: MessageCircle,
    description: 'Shows a hint on hover or keyboard focus.',
    controls: { ...popup, delayDuration: numeric('Hover delay (ms)', 0, 5000) },
    defaults: { ...popupDefaults, side: 'top', delayDuration: 200 },
    preview: (props, options) => <TooltipExample {...props} {...options} />,
    code: (props) => usage('tooltip', props),
  },
  {
    id: 'icon-button',
    title: 'IconButton',
    category: 'Actions',
    icon: Star,
    description: 'Provides a compact action with a required accessible name.',
    controls: {},
    defaults: {},
    preview: (_, options) => <IconButtonExample {...options} />,
    code: () => example('icon-button'),
  },
]
