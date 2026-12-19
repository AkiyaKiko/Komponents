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
  ChevronDown,
  Bell,
  Star,
} from 'lucide-react'
import type { Entry } from '../registry/types'
import { TextareaExample } from '../../../../packages/ui/src/components/textarea/textarea.example'
import { LabelExample } from '../../../../packages/ui/src/components/label/label.example'
import { NativeSelectExample } from '../../../../packages/ui/src/components/native-select/native-select.example'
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
import { ToastExample } from '../../../../packages/ui/src/components/toast/toast.example'
import { IconButtonExample } from '../../../../packages/ui/src/components/icon-button/icon-button.example'
const examples = import.meta.glob('../../../../packages/ui/src/components/*/*.example.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>
function example(id: string) {
  return examples[
    '../../../../packages/ui/src/components/' + id + '/' + id + '.example.tsx'
  ]!.replace(/import type \{ [\w, ]+Props \} from .*\r?\n/, '')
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
    id: 'native-select',
    title: 'NativeSelect',
    category: 'Forms',
    icon: ListFilter,
    description: 'Uses the browser’s built-in option picker.',
    controls: {},
    defaults: {},
    preview: (_, options) => <NativeSelectExample {...options} />,
    code: () => example('native-select'),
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
    controls: {},
    defaults: {},
    preview: (_, options) => <InlineExample {...options} />,
    code: () => example('inline'),
  },
  {
    id: 'section',
    title: 'Section',
    category: 'Layout',
    icon: PanelTop,
    description: 'Groups content in a semantic page section.',
    controls: {},
    defaults: {},
    preview: (_, options) => <SectionExample {...options} />,
    code: () => example('section'),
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
    controls: {},
    defaults: {},
    preview: (_, options) => <AlertExample {...options} />,
    code: () => example('alert'),
  },
  {
    id: 'progress',
    title: 'Progress',
    category: 'Feedback',
    icon: ChartNoAxesColumn,
    description: 'Shows measured progress towards a goal.',
    controls: {},
    defaults: {},
    preview: (_, options) => <ProgressExample {...options} />,
    code: () => example('progress'),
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
    controls: {},
    defaults: {},
    preview: (_, options) => <ToggleGroupExample {...options} />,
    code: () => example('toggle-group'),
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
    description: 'Organizes data in rows and columns.',
    controls: {},
    defaults: {},
    preview: (_, options) => <TableExample {...options} />,
    code: () => example('table'),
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
    description: 'Keeps focus within a modal window.',
    controls: {},
    defaults: {},
    preview: (_, options) => <DialogExample {...options} />,
    code: () => example('dialog'),
  },
  {
    id: 'sheet',
    title: 'Sheet',
    category: 'Overlays',
    icon: PanelRight,
    description: 'Opens a side panel for secondary tasks.',
    controls: {},
    defaults: {},
    preview: (_, options) => <SheetExample {...options} />,
    code: () => example('sheet'),
  },
  {
    id: 'alert-dialog',
    title: 'AlertDialog',
    category: 'Overlays',
    icon: TriangleAlert,
    description: 'Asks for confirmation before continuing.',
    controls: {},
    defaults: {},
    preview: (_, options) => <AlertDialogExample {...options} />,
    code: () => example('alert-dialog'),
  },
  {
    id: 'dropdown-menu',
    title: 'DropdownMenu',
    category: 'Overlays',
    icon: Menu,
    description: 'Opens a menu of keyboard-accessible actions.',
    controls: {},
    defaults: {},
    preview: (_, options) => <DropdownMenuExample {...options} />,
    code: () => example('dropdown-menu'),
  },
  {
    id: 'context-menu',
    title: 'ContextMenu',
    category: 'Overlays',
    icon: MousePointer2,
    description: 'Offers actions on right-click or long press.',
    controls: {},
    defaults: {},
    preview: (_, options) => <ContextMenuExample {...options} />,
    code: () => example('context-menu'),
  },
  {
    id: 'popover',
    title: 'Popover',
    category: 'Overlays',
    icon: MessageSquare,
    description: 'Displays contextual content beside a trigger.',
    controls: {},
    defaults: {},
    preview: (_, options) => <PopoverExample {...options} />,
    code: () => example('popover'),
  },
  {
    id: 'hover-card',
    title: 'HoverCard',
    category: 'Overlays',
    icon: Contact,
    description: 'Previews information about a link.',
    controls: {},
    defaults: {},
    preview: (_, options) => <HoverCardExample {...options} />,
    code: () => example('hover-card'),
  },
  {
    id: 'tooltip',
    title: 'Tooltip',
    category: 'Overlays',
    icon: MessageCircle,
    description: 'Shows a hint on hover or keyboard focus.',
    controls: {},
    defaults: {},
    preview: (_, options) => <TooltipExample {...options} />,
    code: () => example('tooltip'),
  },
  {
    id: 'select',
    title: 'Select',
    category: 'Overlays',
    icon: ChevronDown,
    description: 'Pick one option by clicking or typing its first letters.',
    controls: {},
    defaults: {},
    preview: (_, options) => <SelectExample {...options} />,
    code: () => example('select'),
  },
  {
    id: 'toast',
    title: 'Toast',
    category: 'Feedback',
    icon: Bell,
    description: 'Announces a temporary message without moving focus.',
    controls: {
      duration: {
        type: 'number',
        label: 'Duration (ms)',
        description: 'Time before the toast closes.',
        min: 1,
      },
    },
    defaults: { duration: 5000 },
    preview: ({ duration }, options) => <ToastExample duration={Number(duration)} {...options} />,
    code: ({ duration }) => configuredExample('toast', 'duration={' + duration + '}'),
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
