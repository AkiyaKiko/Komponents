import { Images as ImagePreviewIcon } from 'lucide-react'
import { ImagePreviewExample } from '../../../../packages/ui/src/components/image-preview/image-preview.example'
import { ClipboardList as FormIcon } from 'lucide-react'
import { FormExample } from '../../../../packages/ui/src/components/form/form.example'
import { CodeXml as CodeBlockIcon } from 'lucide-react'
import { CodeBlockExample } from '../../../../packages/ui/src/components/code-block/code-block.example'
import { Copy as CopyButtonIcon } from 'lucide-react'
import { CopyButtonExample } from '../../../../packages/ui/src/components/copy-button/copy-button.example'
import { CalendarCheck as DatePickerIcon } from 'lucide-react'
import { DatePickerExample } from '../../../../packages/ui/src/components/date-picker/date-picker.example'
import { CalendarDays as CalendarIcon } from 'lucide-react'
import { CalendarExample } from '../../../../packages/ui/src/components/calendar/calendar.example'
import { PanelBottom as DrawerIcon } from 'lucide-react'
import { DrawerExample } from '../../../../packages/ui/src/components/drawer/drawer.example'
import { Columns2 as ResizablePanelsIcon } from 'lucide-react'
import { ResizablePanelsExample } from '../../../../packages/ui/src/components/resizable-panels/resizable-panels.example'
import { Command as CommandIcon } from 'lucide-react'
import { CommandExample } from '../../../../packages/ui/src/components/command/command.example'
import { ListFilter as ComboboxIcon } from 'lucide-react'
import { ComboboxExample } from '../../../../packages/ui/src/components/combobox/combobox.example'
import { List as ListIcon, ListTree, FolderOpen } from 'lucide-react'
import { StatusDotExample } from '../../../../packages/ui/src/components/status-dot/status-dot.example'
import { ListExample } from '../../../../packages/ui/src/components/list/list.example'
import { DescriptionListExample } from '../../../../packages/ui/src/components/description-list/description-list.example'
import { EmptyExample } from '../../../../packages/ui/src/components/empty/empty.example'
import { FilePickerExample } from '../../../../packages/ui/src/components/file-picker/file-picker.example'
import { FileUp } from 'lucide-react'
import { withButtons } from './button.demo'
import {
  dialogLayoutDefaults,
  dialogLayoutArgs,
} from '../../../../packages/ui/src/lib/dialog-layout.example'
import {
  buttonEffectsControls,
  buttonEffectsDefaults,
  layoutControls,
  layoutDefaults,
} from './common'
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
import { field } from './input.demo'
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
    .replace(/'\.\.\/([\w-]+)\/\1'/g, "'@/components/ui/$1'")
    .replace(/Example\([\s\S]*?\)(?=\s*\{)/, 'Example()')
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
function textField(label: string) {
  return { type: 'text' as const, label, description: label }
}
function flag(label: string) {
  return { label, type: 'boolean' as const, description: label }
}
function numeric(label: string, min: number, max?: number) {
  return { label, type: 'number' as const, description: label, min, max }
}
const dialogControls = {
  textAlign: {
    ...choice('Text alignment', dialogLayoutArgs.textAlign.options),
    group: 'Text layout',
  },
  textDirection: {
    ...choice('Text direction', dialogLayoutArgs.textDirection.options),
    group: 'Text layout',
  },
  textItems: { ...choice('Text items', dialogLayoutArgs.textItems.options), group: 'Text layout' },
  textJustify: {
    ...choice('Text justify', dialogLayoutArgs.textJustify.options),
    group: 'Text layout',
  },
  textGap: { ...choice('Text gap', dialogLayoutArgs.textGap.options), group: 'Text layout' },
  buttonDirection: {
    ...choice('Button direction', dialogLayoutArgs.buttonDirection.options),
    group: 'Button layout',
  },
  buttonAlign: {
    ...choice('Button alignment', dialogLayoutArgs.buttonAlign.options),
    group: 'Button layout',
  },
  buttonJustify: {
    ...choice('Button justify', dialogLayoutArgs.buttonJustify.options),
    group: 'Button layout',
  },
  buttonGap: {
    ...choice('Button gap', dialogLayoutArgs.buttonGap.options),
    group: 'Button layout',
  },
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
function usage(id: string, props: Entry['defaults'], locals: string[] = []) {
  let source = example(id)
  const fields: string[] = []
  const declarations: string[] = []
  for (const [key, value] of Object.entries(props)) {
    const literal = JSON.stringify(value)
    const attr =
      typeof value === 'string' && !/["&\\\r\n]/.test(value) ? literal : '{' + literal + '}'
    if (locals.includes(key)) declarations.push(key + ' = ' + literal)
    else if (!source.includes('{' + key + '}')) fields.push(key + '=' + attr)
  }
  // Resolve child slots before inserting user text so braces inside a label stay literal.
  source = source.replace(/(=?)\{([a-zA-Z]+)\}/g, (match, equals, key) => {
    if (locals.includes(key) || !Object.hasOwn(props, key)) return match
    const value = props[key]
    const literal = JSON.stringify(value)
    return equals && typeof value === 'string' && !/["&\\\r\n]/.test(value)
      ? '=' + literal
      : equals + '{' + literal + '}'
  })
  if (declarations.length)
    source = source.replace('Example()', () => 'Example({ ' + declarations.join(', ') + ' } = {})')
  return source.replace('{...options}', () => fields.join(' ') + ' {...options}')
}
const statusOptions = ['neutral', 'success', 'warning', 'error', 'info']
const dotSize = choice('Size', ['xs', 'sm', 'md', 'lg'])
const listControls = {
  variant: choice('Variant', ['plain', 'divided', 'cards']),
  size: choice('Size', ['sm', 'md']),
}
export const extended: Entry[] = [
  {
    id: 'image-preview',
    title: 'ImagePreview',
    category: 'Media',
    icon: ImagePreviewIcon,
    description:
      'Scroll to zoom and drag the enlarged image to pan. Use arrow keys to switch images and Escape to close.',
    controls: {
      zoom: flag('Zoom controls'),
      loop: flag('Wrap navigation'),
      start: numeric('Initial image index', 0, 1),
      caption: textField('First image description'),
    },
    defaults: { zoom: true, loop: true, start: 0, caption: 'Coast' },
    preview: (props, options) => <ImagePreviewExample {...props} {...options} />,
    code: (props) => usage('image-preview', props, ['zoom', 'loop', 'start', 'caption']),
  },
  {
    id: 'form',
    title: 'Form',
    category: 'Forms',
    icon: FormIcon,
    description: 'Manage field values, validate input and announce errors before submission.',
    controls: {
      required: flag('Require email'),
      live: flag('Validate as you type'),
      label: textField('Field label'),
      submitLabel: textField('Submit label'),
      disabled: flag('Disabled'),
      reject: flag('Simulate submission error'),
    },
    defaults: {
      required: true,
      live: true,
      label: 'Email',
      submitLabel: 'Subscribe',
      disabled: false,
      reject: false,
    },
    preview: (props, options) => <FormExample {...props} {...options} />,
    code: (props) =>
      usage('form', props, ['required', 'live', 'label', 'submitLabel', 'disabled', 'reject']),
  },
  {
    id: 'code-block',
    title: 'CodeBlock',
    category: 'Data display',
    icon: CodeBlockIcon,
    description: 'Display source code with optional line numbers, wrapping and copying.',
    controls: {
      code: textField('Source code'),
      language: textField('Language label'),
      copy: flag('Copy action'),
      numbers: flag('Line numbers'),
      wrap: flag('Wrap long lines'),
    },
    defaults: {
      code: 'const name = "Studio"\\nconsole.log(name)',
      language: 'TypeScript',
      copy: true,
      numbers: true,
      wrap: false,
    },
    preview: (props, options) => <CodeBlockExample {...props} {...options} />,
    code: (props) => usage('code-block', props, ['code', 'language', 'copy', 'numbers', 'wrap']),
  },
  {
    id: 'copy-button',
    title: 'CopyButton',
    category: 'Actions',
    icon: CopyButtonIcon,
    description: 'Copy text with accessible success and failure feedback.',
    controls: {
      text: textField('Clipboard text'),
      label: textField('Button label'),
      duration: numeric('Feedback time (ms)', 100, 5000),
      disabled: flag('Disabled'),
    },
    defaults: { text: 'pnpm dev', label: 'Copy', duration: 1800, disabled: false },
    preview: (props, options) => <CopyButtonExample {...props} {...options} />,
    code: (props) => usage('copy-button', props, ['text', 'label', 'duration', 'disabled']),
  },
  {
    id: 'date-picker',
    title: 'DatePicker',
    category: 'Forms',
    icon: DatePickerIcon,
    description: 'Choose a date from a popover and return focus to the trigger.',
    controls: {
      controlled: flag('Show controlled date'),
      placeholder: textField('Placeholder'),
      min: textField('Earliest date'),
      max: textField('Latest date'),
      monday: flag('Start on Monday'),
      disabled: flag('Disabled'),
      initial: textField('Initial date'),
    },
    defaults: {
      controlled: false,
      placeholder: 'Select date',
      min: '',
      max: '',
      monday: true,
      disabled: false,
      initial: '',
    },
    preview: (props, options) => (
      <DatePickerExample key={String(props.initial)} {...props} {...options} />
    ),
    code: (props) =>
      usage('date-picker', props, [
        'controlled',
        'placeholder',
        'min',
        'max',
        'monday',
        'disabled',
        'initial',
      ]),
  },
  {
    id: 'calendar',
    title: 'Calendar',
    category: 'Forms',
    icon: CalendarIcon,
    description: 'Select a local calendar date with arrow keys and configurable date limits.',
    controls: {
      controlled: flag('Show controlled date'),
      initial: textField('Selected date (YYYY-MM-DD)'),
      min: textField('Earliest date'),
      max: textField('Latest date'),
      monday: flag('Start on Monday'),
    },
    defaults: {
      controlled: false,
      initial: '2026-06-12',
      min: '2026-01-01',
      max: '2026-12-31',
      monday: true,
    },
    preview: (props, options) => (
      <CalendarExample key={String(props.initial)} {...props} {...options} />
    ),
    code: (props) => usage('calendar', props, ['controlled', 'initial', 'min', 'max', 'monday']),
  },
  {
    id: 'drawer',
    title: 'Drawer',
    category: 'Overlays',
    icon: DrawerIcon,
    description: 'Open a mobile drawer and swipe its handle toward the edge to dismiss.',
    controls: {
      side: {
        label: 'Edge',
        description: 'Edge',
        type: 'select',
        options: ['bottom', 'left', 'right', 'top'],
      },
      swipe: flag('Swipe to dismiss'),
      title: textField('Drawer title'),
      trigger: textField('Trigger text'),
      content: textField('Body'),
    },
    defaults: {
      side: 'bottom',
      swipe: true,
      title: 'Filters',
      trigger: 'Open drawer',
      content: 'Choose filters for your workspace.',
    },
    preview: (props, options) => <DrawerExample {...props} {...options} />,
    code: (props) => usage('drawer', props, ['side', 'swipe', 'title', 'trigger', 'content']),
  },
  {
    id: 'resizable-panels',
    title: 'ResizablePanels',
    category: 'Layout',
    icon: ResizablePanelsIcon,
    description:
      'Resize two panes with a pointer or arrow keys. Double-click the divider to collapse.',
    controls: {
      vertical: flag('Vertical split'),
      initialSize: numeric('Initial size (%)', 0, 100),
      minSize: numeric('Minimum (%)', 0, 100),
      maxSize: numeric('Maximum (%)', 0, 100),
      collapsible: flag('Collapsible first pane'),
      persist: flag('Remember layout'),
      first: textField('First pane'),
      second: textField('Second pane'),
    },
    defaults: {
      vertical: false,
      initialSize: 40,
      minSize: 15,
      maxSize: 80,
      collapsible: true,
      persist: false,
      first: 'Files',
      second: 'Editor',
    },
    preview: (props, options) => <ResizablePanelsExample {...props} {...options} />,
    code: (props) =>
      usage('resizable-panels', props, [
        'vertical',
        'initialSize',
        'minSize',
        'maxSize',
        'collapsible',
        'persist',
        'first',
        'second',
      ]),
  },
  {
    id: 'command',
    title: 'Command',
    category: 'Navigation',
    icon: CommandIcon,
    description: 'Find and run grouped commands inline or inside a dialog.',
    controls: {
      dialog: flag('Open in Dialog'),
      grouped: flag('Show command groups'),
      shortcuts: flag('Enable shortcuts'),
      emptyText: textField('Empty message'),
      placeholder: textField('Placeholder'),
    },
    defaults: {
      dialog: true,
      grouped: true,
      shortcuts: true,
      emptyText: 'No matching commands',
      placeholder: 'Search commands',
    },
    preview: (props, options) => <CommandExample {...props} {...options} />,
    code: (props) =>
      usage('command', props, ['dialog', 'grouped', 'shortcuts', 'emptyText', 'placeholder']),
  },
  {
    id: 'combobox',
    title: 'Combobox',
    category: 'Forms',
    icon: ComboboxIcon,
    description: 'Search grouped suggestions, select one or more values and remove tags.',
    controls: {
      inline: flag('Always show results'),
      emptyText: textField('Empty message'),
      multiple: flag('Allow multiple selections'),
      grouped: flag('Group suggestions'),
      asyncSearch: flag('Simulate remote search'),
      custom: flag('Show option initials'),
      placeholder: textField('Placeholder'),
      disabled: flag('Disabled'),
      delay: numeric('Search delay (ms)', 0, 1500),
      initial: flag('Preselect Paris'),
      controlled: flag('Show controlled values'),
    },
    defaults: {
      inline: false,
      emptyText: 'No results',
      multiple: true,
      grouped: true,
      asyncSearch: false,
      custom: true,
      placeholder: 'Find a city',
      disabled: false,
      delay: 200,
      initial: true,
      controlled: false,
    },
    preview: (props, options) => (
      <ComboboxExample key={String(props.initial)} {...props} {...options} />
    ),
    code: (props) =>
      usage('combobox', props, [
        'inline',
        'emptyText',
        'multiple',
        'grouped',
        'asyncSearch',
        'custom',
        'placeholder',
        'disabled',
        'delay',
        'initial',
        'controlled',
      ]),
  },
  {
    id: 'status-dot',
    title: 'StatusDot',
    category: 'Data display',
    icon: CircleDot,
    description:
      'Show a status beside text or use the label as the accessible name of a standalone dot.',
    controls: {
      label: textField('Label'),
      dotOnly: flag('Dot only'),
      variant: choice('Variant', statusOptions),
      size: dotSize,
      ring: flag('Ring'),
      pulse: flag('Pulse'),
    },
    defaults: {
      label: 'Available',
      dotOnly: false,
      variant: 'success',
      size: 'sm',
      ring: false,
      pulse: false,
    },
    preview: (props, options) => <StatusDotExample {...props} {...options} />,
    code: (props) => usage('status-dot', props, ['dotOnly', 'label']),
  },
  {
    id: 'list',
    title: 'List',
    category: 'Data display',
    icon: ListIcon,
    description:
      'List and ListItem display content, links or buttons. A trailing action operates independently.',
    controls: {
      ...listControls,
      gap: choice('Gap', ['none', 'sm', 'md', 'lg']),
      title: textField('Item title'),
      description: textField('Item description'),
      leading: choice('Leading content', ['none', 'avatar', 'status']),
      trailing: choice('Trailing content', ['none', 'badge', 'button']),
      interaction: choice('Item interaction', ['display', 'link', 'button']),
      ordered: flag('Ordered'),
      selected: flag('Selected'),
      disabled: flag('Disabled'),
      truncate: flag('Truncate'),
      empty: flag('Empty list'),
    },
    defaults: {
      variant: 'cards',
      size: 'sm',
      gap: 'sm',
      title: 'Design system',
      description: 'Updated today',
      leading: 'avatar',
      trailing: 'badge',
      interaction: 'display',
      selected: true,
      disabled: false,
      truncate: false,
      empty: false,
      ordered: false,
    },
    preview: (props, options) => <ListExample {...props} {...options} />,
    code: (props) => usage('list', props, ['title', 'empty', 'leading', 'trailing', 'interaction']),
  },
  {
    id: 'description-list',
    title: 'DescriptionList',
    category: 'Data display',
    icon: ListTree,
    description:
      'DescriptionList pairs each DescriptionItem label with a value. Clear the value to try a placeholder.',
    controls: {
      ...listControls,
      layout: choice('Layout', ['horizontal', 'vertical']),
      columns: numeric('Columns', 1, 4),
      align: choice('Value alignment', ['left', 'center', 'right']),
      labelWidth: numeric('Label width (px)', 40, 200),
      label: textField('Item label'),
      file: textField('Item value'),
      truncate: flag('Truncate value'),
      customPlaceholder: flag('Override placeholder'),
      itemPlaceholder: textField('Item placeholder'),
      placeholder: textField('Placeholder'),
    },
    defaults: {
      variant: 'divided',
      size: 'md',
      columns: 2,
      align: 'left',
      layout: 'horizontal',
      labelWidth: 96,
      label: 'Document',
      file: 'overview.pdf',
      truncate: false,
      customPlaceholder: false,
      itemPlaceholder: 'Not provided',
      placeholder: '—',
    },
    preview: (props, options) => <DescriptionListExample {...props} {...options} />,
    code: (props) => usage('description-list', props, ['itemPlaceholder', 'customPlaceholder']),
  },
  withButtons(
    {
      id: 'empty',
      title: 'Empty',
      category: 'Feedback',
      icon: FolderOpen,
      description:
        'Explain an empty view with optional media, text and an action. Media takes precedence over the icon.',
      controls: {
        title: textField('Title'),
        description: textField('Description'),
        size: choice('Size', ['compact', 'default']),
        layout: choice('Layout', ['vertical', 'horizontal']),
        align: choice('Align', ['start', 'center', 'end']),
        caption: textField('Extra content'),
        showMedia: flag('Show illustration'),
        showIcon: flag('Show icon'),
        showAction: flag('Show action'),
        fill: flag('Fill area'),
      },
      defaults: {
        title: 'No files selected',
        description: 'Choose a local file to get started.',
        size: 'default',
        layout: 'vertical',
        align: 'center',
        caption: '',
        showMedia: false,
        showIcon: true,
        showAction: true,
        fill: false,
      },
      preview: (props, options, parts) => <EmptyExample {...parts} {...props} {...options} />,
      code: (props) => usage('empty', props, ['showIcon', 'showAction', 'showMedia', 'caption']),
    },
    { primary: 'Choose file' },
  ),
  {
    id: 'file-picker',
    title: 'FilePicker',
    category: 'Forms',
    icon: FileUp,
    description:
      'Select files locally without uploading. Accept takes comma-separated extensions or MIME types. Multiple selections append by default.',
    controls: {
      label: textField('Trigger label'),
      variant: choice('Variant', ['button', 'dropzone']),
      accept: textField('Accept'),
      controlled: flag('Controlled selection'),
      seed: flag('Start with a sample file'),
      rejectEmpty: flag('Reject empty files'),
      captureMode: choice('Mobile capture', ['off', 'auto', 'user', 'environment']),
      triggerClassName: textField('Trigger class'),
      multiple: flag('Multiple'),
      mode: choice('Selection', ['append', 'replace']),
      maxFiles: numeric('File limit', 1),
      maxSize: numeric('Bytes per file', 1),
      showFileList: flag('Show files'),
      disabled: flag('Disabled'),
      loading: flag('Loading'),
    },
    defaults: {
      label: 'Choose files',
      controlled: false,
      seed: false,
      rejectEmpty: false,
      captureMode: 'off',
      triggerClassName: '',
      variant: 'dropzone',
      accept: '',
      multiple: true,
      mode: 'append',
      maxFiles: 4,
      maxSize: 10485760,
      showFileList: true,
      disabled: false,
      loading: false,
    },
    preview: (props, options) => (
      <FilePickerExample
        key={[props.multiple, props.controlled, props.seed].join()}
        {...props}
        {...options}
      />
    ),
    code: (props) =>
      usage('file-picker', props, ['controlled', 'seed', 'rejectEmpty', 'captureMode']),
  },
  {
    id: 'textarea',
    title: 'Textarea',
    category: 'Forms',
    icon: Text,
    description:
      'Enable rich text and select words for quick formatting, or type **bold** and press Space.',
    controls: {
      showOutput: flag('Show serialized value'),
      richText: flag('Rich text'),
      showToolbar: flag('Formatting toolbar'),
      floatingToolbar: flag('Floating toolbar'),
      variant: choice('Variant', ['outline', 'soft', 'underline']),
      placeholder: textField('Placeholder'),
      rows: numeric('Rows', 1, 16),
      disabled: flag('Disabled'),
      readOnly: flag('Read only'),
      'aria-invalid': flag('Invalid'),
    },
    defaults: {
      showOutput: false,
      richText: false,
      showToolbar: true,
      floatingToolbar: true,
      variant: 'outline',
      placeholder: 'Write a note…',
      rows: 4,
      disabled: false,
      readOnly: false,
      'aria-invalid': false,
    },
    preview: (props, options) => <TextareaExample {...props} {...options} />,
    code: ({ showToolbar, floatingToolbar, ...props }) =>
      usage(
        'textarea',
        props.richText
          ? { ...props, showToolbar: showToolbar!, floatingToolbar: floatingToolbar! }
          : props,
        ['showOutput'],
      ),
  },
  {
    id: 'label',
    title: 'Label',
    category: 'Forms',
    icon: Type,
    description: 'Associates a caption with a form control.',
    controls: {
      caption: textField('Label'),
      defaultChecked: flag('Initially checked'),
      disabled: flag('Disabled'),
    },
    defaults: { caption: 'Remember me', defaultChecked: false, disabled: false },
    preview: (props, options) => (
      <LabelExample key={String(props.defaultChecked)} {...props} {...options} />
    ),
    code: (props) => usage('label', props),
  },
  {
    id: 'select',
    title: 'Select',
    category: 'Forms',
    icon: ListFilter,
    description: 'Choose one option using the browser’s native select with themed styling.',
    controls: {
      defaultValue: choice('Default selection', ['English', '中文', '日本語']),
      disabled: flag('Disabled'),
      required: flag('Required'),
      'aria-invalid': flag('Invalid'),
    },
    defaults: { defaultValue: 'English', disabled: false, required: false, 'aria-invalid': false },
    preview: (props, options) => (
      <SelectExample key={String(props.defaultValue)} {...props} {...options} />
    ),
    code: (props) => usage('select', props),
  },
  {
    id: 'separator',
    title: 'Separator',
    category: 'Layout',
    icon: Minus,
    description: 'Divides related sections horizontally or vertically.',
    controls: {
      orientation: choice('Orientation', ['horizontal', 'vertical']),
      label: textField('Divider text'),
      spacing: numeric('Spacing (px)', 0, 40),
    },
    defaults: { orientation: 'horizontal', label: '', spacing: 16 },
    preview: (props, options) => <SeparatorExample {...props} {...options} />,
    code: (props) => usage('separator', props, ['orientation', 'spacing', 'label']),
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
    controls: {
      modifier: choice('Modifier', ['Ctrl', '⌘', 'Alt', 'Shift']),
      shortcut: textField('Key'),
    },
    defaults: { modifier: 'Ctrl', shortcut: 'K' },
    preview: (props, options) => <KbdExample {...props} {...options} />,
    code: (props) => usage('kbd', props),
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
    description:
      'Group related controls visually. This example uses radio buttons for a single choice.',
    controls: {
      initialView: choice('Default view', ['list', 'grid']),
      vertical: flag('Vertical'),
      disabled: flag('Disabled'),
    },
    defaults: { initialView: 'list', vertical: false, disabled: false },
    preview: (props, options) => (
      <ButtonGroupExample key={String(props.initialView)} {...props} {...options} />
    ),
    code: (props) => usage('button-group', props, ['initialView', 'vertical']),
  },
  {
    id: 'scroll-area',
    title: 'ScrollArea',
    category: 'Layout',
    icon: ScrollText,
    description:
      'Constrain scrolling to one or both axes. Try a fixed height, a maximum or the content’s natural height.',
    controls: {
      variant: choice('Variant', ['outline', 'plain', 'filled']),
      padding: choice('Padding', ['none', 'sm', 'md', 'lg']),
      orientation: choice('Orientation', ['vertical', 'horizontal', 'both']),
      scrollbar: choice('Scrollbar', ['auto', 'always', 'hover', 'scroll']),
      heightMode: choice('Height mode', ['fixed', 'maximum', 'auto']),
      maxHeight: numeric('Maximum height (px)', 70, 400),
      showScrollAction: flag('Show scroll to start'),
      viewportClassName: textField('Viewport class'),
      contentClassName: textField('Content class'),
      height: numeric('Height (px)', 70, 400),
      dir: choice('Direction', ['ltr', 'rtl']),
    },
    defaults: {
      variant: 'outline',
      padding: 'md',
      orientation: 'both',
      scrollbar: 'auto',
      heightMode: 'fixed',
      maxHeight: 192,
      showScrollAction: false,
      viewportClassName: '',
      contentClassName: '',
      height: 192,
      dir: 'ltr',
    },
    preview: (props, options) => <ScrollAreaExample {...props} {...options} />,
    code: (props) =>
      usage('scroll-area', props, [
        'height',
        'maxHeight',
        'orientation',
        'heightMode',
        'showScrollAction',
      ]),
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
    controls: { width: numeric('Width units', 1, 32), height: numeric('Height units', 1, 32) },
    defaults: { width: 16, height: 9 },
    preview: (props, options) => <AspectRatioExample {...props} {...options} />,
    code: (props) => usage('aspect-ratio', props, ['width', 'height']),
  },
  {
    id: 'alert',
    title: 'Alert',
    category: 'Feedback',
    icon: CircleAlert,
    description: 'Presents an inline status or warning.',
    controls: {
      variant: choice('Variant', ['info', 'success', 'warning', 'destructive']),
      heading: textField('Title'),
      description: textField('Description'),
    },
    defaults: {
      variant: 'success',
      heading: 'Project update',
      description: 'Check the latest changes before publishing.',
    },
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
    description:
      'Display progress as a line or a gauge with an adjustable sweep. Partial arcs open downward.',
    controls: {
      value: numeric('Value', 0),
      max: numeric('Maximum', 1),
      showValue: flag('Show value'),
      valuePosition: choice('Value position', [
        'bubble',
        'top',
        'bottom',
        'left',
        'right',
        'center',
      ]),
      valueFormat: choice('Value format', ['percent', 'fraction', 'number']),
      shape: choice('Shape', ['line', 'gauge']),
      radius: { ...numeric('Radius (px)', 8, 240), rangeLabel: 'Adjust gauge size' },
      angle: { ...numeric('Angle (°)', 0, 360), rangeLabel: 'Adjust sweep' },
      direction: choice('Direction', ['clockwise', 'counterclockwise']),
      thickness: { ...numeric('Thickness (px)', 1, 48), rangeLabel: 'Adjust stroke weight' },
      effect: choice('Fill effect', ['none', 'flow', 'shimmer', 'fluid']),
      cycleDuration: cycle,
    },
    defaults: {
      value: 65,
      max: 100,
      showValue: true,
      valuePosition: 'bubble',
      valueFormat: 'percent',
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
              angle: angle!,
            },
        ['valueFormat'],
      ),
  },
  field,
  {
    id: 'checkbox',
    title: 'Checkbox',
    category: 'Forms',
    icon: SquareCheck,
    description: 'Checkbox represents a checked, unchecked or indeterminate state.',
    controls: {
      caption: textField('Label'),
      defaultChecked: flag('Initially checked'),
      indeterminate: flag('Indeterminate'),
      disabled: flag('Disabled'),
    },
    defaults: {
      caption: 'Send updates',
      defaultChecked: true,
      indeterminate: false,
      disabled: false,
    },
    preview: (props, options) => (
      <CheckboxExample
        key={String(props.defaultChecked) + '-' + props.indeterminate}
        {...props}
        {...options}
      />
    ),
    code: (props) => usage('checkbox', props, ['indeterminate', 'defaultChecked']),
  },
  {
    id: 'switch',
    title: 'Switch',
    category: 'Forms',
    icon: ToggleLeft,
    description: 'Turns a setting on or off.',
    controls: {
      caption: textField('Label'),
      defaultChecked: flag('Initially checked'),
      disabled: flag('Disabled'),
    },
    defaults: { caption: 'Notifications', defaultChecked: true, disabled: false },
    preview: (props, options) => (
      <SwitchExample key={String(props.defaultChecked)} {...props} {...options} />
    ),
    code: (props) => usage('switch', props),
  },
  {
    id: 'radio-group',
    title: 'RadioGroup',
    category: 'Forms',
    icon: CircleDot,
    description: 'RadioGroup lets users select one option with the keyboard or pointer.',
    controls: {
      defaultValue: choice('Default value', ['public', 'private']),
      orientation: choice('Orientation', ['vertical', 'horizontal']),
      loop: flag('Loop navigation'),
      disabled: flag('Disabled'),
      required: flag('Required'),
    },
    defaults: {
      defaultValue: 'public',
      orientation: 'vertical',
      loop: true,
      disabled: false,
      required: false,
    },
    preview: (props, options) => (
      <RadioGroupExample key={String(props.defaultValue)} {...props} {...options} />
    ),
    code: (props) => usage('radio-group', props),
  },
  {
    id: 'slider',
    title: 'Slider',
    category: 'Forms',
    icon: SlidersHorizontal,
    description:
      'Set a single value or use two thumbs to select a range. Drag a thumb to see its value.',
    controls: {
      min: numeric('Minimum', -1000, 9999),
      max: numeric('Maximum', 1, 10000),
      step: numeric('Step', 1, 1000),
      defaultValue: numeric('Default value', -1000, 10000),
      lowerLabel: textField('First thumb name'),
      upperLabel: textField('Second thumb name'),
      range: flag('Range selection'),
      endValue: numeric('Upper value', -1000, 10000),
      orientation: choice('Orientation', ['horizontal', 'vertical']),
      inverted: flag('Inverted'),
      disabled: flag('Disabled'),
      showValue: flag('Value bubble'),
      suffix: textField('Value suffix'),
    },
    defaults: {
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 40,
      lowerLabel: 'Lower value',
      upperLabel: 'Upper value',
      range: false,
      endValue: 80,
      orientation: 'horizontal',
      inverted: false,
      disabled: false,
      showValue: true,
      suffix: '',
    },
    preview: ({ defaultValue, range, endValue, lowerLabel, upperLabel, ...props }, options) => (
      <SliderExample
        key={[props.min, props.max, props.step, defaultValue, range, endValue].join('-')}
        {...props}
        defaultValue={range ? [Number(defaultValue), Number(endValue)] : [Number(defaultValue)]}
        labels={range ? [String(lowerLabel), String(upperLabel)] : undefined}
        {...options}
      />
    ),
    code: ({ defaultValue, range, endValue, lowerLabel, upperLabel, ...props }) =>
      usage('slider', props, ['orientation', 'suffix']).replace(
        /<Slider\s+/,
        () =>
          '<Slider defaultValue={[' +
          defaultValue +
          (range ? ', ' + endValue : '') +
          ']} ' +
          (range ? 'labels={' + JSON.stringify([lowerLabel, upperLabel]) + '} ' : ''),
      ),
  },
  {
    id: 'toggle',
    title: 'Toggle',
    category: 'Actions',
    icon: Bold,
    description: 'Switch an action between pressed and unpressed states.',
    controls: { defaultPressed: flag('Initially pressed'), disabled: flag('Disabled') },
    defaults: { defaultPressed: false, disabled: false },
    preview: (props, options) => (
      <ToggleExample key={String(props.defaultPressed)} {...props} {...options} />
    ),
    code: (props) => usage('toggle', props),
  },
  {
    id: 'toggle-group',
    title: 'ToggleGroup',
    category: 'Actions',
    icon: AlignLeft,
    description: 'Selects one or several related actions.',
    controls: {
      multiple: flag('Multiple selection'),
      allowEmpty: flag('Allow empty selection'),
      orientation: choice('Orientation', ['horizontal', 'vertical']),
      disabled: flag('Disabled'),
      loop: flag('Loop navigation'),
    },
    defaults: {
      multiple: false,
      allowEmpty: false,
      orientation: 'horizontal',
      disabled: false,
      loop: true,
    },
    preview: (props, options) => (
      <ToggleGroupExample key={String(props.multiple)} {...props} {...options} />
    ),
    code: (props) => usage('toggle-group', props, ['multiple']),
  },
  {
    id: 'avatar',
    title: 'Avatar',
    category: 'Data display',
    icon: CircleUser,
    description:
      'Avatar displays an image or fallback. AvatarStatus adds a named status marker at a corner.',
    controls: {
      size: dotSize,
      dotSize: { ...dotSize, label: 'Status size' },
      ring: flag('Status ring'),
      statusLabel: textField('Accessible status name'),
      showStatus: flag('Show status'),
      status: choice('Status', statusOptions),
      position: choice('Status position', ['bottom-right', 'bottom-left', 'top-right', 'top-left']),
      pulse: flag('Pulse'),
      fallback: textField('Initials'),
      src: textField('Image URL'),
      alt: textField('Image description'),
      delayMs: numeric('Fallback delay (ms)', 0, 3000),
    },
    defaults: {
      size: 'md',
      dotSize: 'sm',
      ring: true,
      statusLabel: 'Available',
      showStatus: true,
      status: 'success',
      position: 'bottom-right',
      pulse: false,
      fallback: 'AK',
      src: '',
      alt: 'Akiya',
      delayMs: 0,
    },
    preview: (props, options) => (
      <AvatarExample key={String(props.delayMs) + props.src} {...props} {...options} />
    ),
    code: (props) => usage('avatar', props, ['showStatus']),
  },
  {
    id: 'tabs',
    title: 'Tabs',
    category: 'Navigation',
    icon: PanelsTopLeft,
    description: 'Switches between related views with arrow keys.',
    controls: {
      defaultValue: choice('Default tab', ['account', 'privacy']),
      stableSize: flag('Stable size'),
      activationMode: choice('Activation', ['automatic', 'manual']),
      orientation: choice('Orientation', ['horizontal', 'vertical']),
      loop: flag('Loop navigation'),
    },
    defaults: {
      defaultValue: 'account',
      stableSize: true,
      activationMode: 'automatic',
      orientation: 'horizontal',
      loop: true,
    },
    preview: (props, options) => (
      <TabsExample key={String(props.defaultValue)} {...props} {...options} />
    ),
    code: (props) => usage('tabs', props),
  },
  {
    id: 'accordion',
    title: 'Accordion',
    category: 'Data display',
    icon: ListCollapse,
    description: 'Expands one or more sections of content.',
    controls: {
      multiple: flag('Multiple sections'),
      collapsible: flag('Collapsible'),
      defaultPanel: choice('Default section', ['one', 'two']),
      disabled: flag('Disabled'),
    },
    defaults: { multiple: false, collapsible: true, defaultPanel: 'one', disabled: false },
    preview: (props, options) => (
      <AccordionExample key={String(props.multiple) + props.defaultPanel} {...props} {...options} />
    ),
    code: (props) => usage('accordion', props, ['multiple', 'collapsible', 'defaultPanel']),
  },
  withButtons(
    {
      id: 'collapsible',
      title: 'Collapsible',
      category: 'Data display',
      icon: ChevronsUpDown,
      description: 'Toggles the visibility of extra content.',
      controls: { defaultOpen: flag('Initially open'), disabled: flag('Disabled') },
      defaults: { defaultOpen: false, disabled: false },
      preview: (props, options, parts) => (
        <CollapsibleExample {...parts} key={String(props.defaultOpen)} {...props} {...options} />
      ),
      code: (props) => usage('collapsible', props),
    },
    { trigger: 'Project details' },
  ),
  {
    id: 'table',
    title: 'Table',
    category: 'Data display',
    icon: Table2,
    description:
      'DataTable adds sorting, filtering and editing to Table. Enter saves a cell and Escape cancels.',
    controls: {
      controlled: flag('Controlled data'),
      highlight: flag('Highlight first row'),
      strike: flag('Strike second row'),
      className: textField('Table class'),
      label: textField('Table title'),
      variant: choice('Style', ['plain', 'striped', 'grid']),
      compact: flag('Compact rows'),
      pageSize: numeric('Rows per page (0 disables pagination)', 0, 50),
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
      controlled: false,
      highlight: false,
      strike: false,
      className: '',
      label: 'Projects',
      variant: 'striped',
      compact: false,
      pageSize: 0,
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
    preview: (props, options) => (
      <TableExample
        key={[props.controlled, props.highlight, props.strike].join()}
        {...props}
        {...options}
      />
    ),
    code: (props) => usage('table', props, ['controlled', 'highlight', 'strike']),
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    category: 'Navigation',
    icon: ChevronRight,
    description: 'Shows the path to the current page.',
    controls: {
      root: textField('Root'),
      separator: choice('Separator', ['/', '›', '→', '·']),
      current: textField('Current page'),
    },
    defaults: { root: 'Home', separator: '/', current: 'Projects' },
    preview: (props, options) => <BreadcrumbExample {...props} {...options} />,
    code: (props) => usage('breadcrumb', props),
  },
  {
    id: 'pagination',
    title: 'Pagination',
    category: 'Navigation',
    icon: Ellipsis,
    description: 'Moves between numbered pages.',
    controls: { count: numeric('Pages', 1, 10), current: numeric('Current page', 1, 10) },
    defaults: { count: 3, current: 2 },
    preview: (props, options) => <PaginationExample {...props} {...options} />,
    code: (props) => usage('pagination', props, ['count', 'current']),
  },
  withButtons(
    {
      id: 'dialog',
      title: 'Dialog',
      category: 'Overlays',
      icon: AppWindow,
      description: 'Choose a position, then arrange the text and buttons independently.',
      controls: { position: placement, ...dialogControls },
      defaults: { position: 'center', ...dialogLayoutDefaults },
      preview: (props, options, parts) => <DialogExample {...parts} {...props} {...options} />,
      code: (props) => usage('dialog', props),
    },
    { trigger: 'Open dialog', primary: 'Done', secondary: 'Back' },
  ),
  withButtons(
    {
      id: 'sheet',
      title: 'Sheet',
      category: 'Overlays',
      icon: PanelRight,
      description: 'Opens a side panel for secondary tasks.',
      controls: { side, ...dialogControls },
      defaults: { side: 'right', ...dialogLayoutDefaults },
      preview: (props, options, parts) => <SheetExample {...parts} {...props} {...options} />,
      code: (props) => usage('sheet', props),
    },
    { trigger: 'View details', primary: 'Done', secondary: 'Back' },
  ),
  withButtons(
    {
      id: 'alert-dialog',
      title: 'AlertDialog',
      category: 'Overlays',
      icon: TriangleAlert,
      description: 'Ask for confirmation with separate text and action layouts.',
      controls: { position: placement, ...dialogControls },
      defaults: { position: 'center', ...dialogLayoutDefaults },
      preview: (props, options, parts) => <AlertDialogExample {...parts} {...props} {...options} />,
      code: (props) => usage('alert-dialog', props),
    },
    { trigger: 'Remove draft', primary: 'Confirm', secondary: 'Cancel' },
  ),
  withButtons(
    {
      id: 'dropdown-menu',
      title: 'DropdownMenu',
      category: 'Overlays',
      icon: Menu,
      description: 'Opens a menu of keyboard-accessible actions.',
      controls: { ...popup },
      defaults: { ...popupDefaults },
      preview: (props, options, parts) => (
        <DropdownMenuExample {...parts} {...props} {...options} />
      ),
      code: (props) => usage('dropdown-menu', props),
    },
    { trigger: 'Actions' },
  ),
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
  withButtons(
    {
      id: 'popover',
      title: 'Popover',
      category: 'Overlays',
      icon: MessageSquare,
      description: 'Displays contextual content beside a trigger.',
      controls: { ...popup },
      defaults: { ...popupDefaults },
      preview: (props, options, parts) => <PopoverExample {...parts} {...props} {...options} />,
      code: (props) => usage('popover', props),
    },
    { trigger: 'More info' },
  ),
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
  withButtons(
    {
      id: 'tooltip',
      title: 'Tooltip',
      category: 'Overlays',
      icon: MessageCircle,
      description: 'Shows a hint on hover or keyboard focus.',
      controls: { ...popup, delayDuration: numeric('Hover delay (ms)', 0, 5000) },
      defaults: { ...popupDefaults, side: 'top', delayDuration: 200 },
      preview: (props, options, parts) => <TooltipExample {...parts} {...props} {...options} />,
      code: (props) => usage('tooltip', props),
    },
    { trigger: 'Hover or focus' },
  ),
  {
    id: 'icon-button',
    title: 'IconButton',
    category: 'Actions',
    icon: Star,
    description: 'Provides a compact action with a required accessible name.',
    controls: {
      ...buttonEffectsControls,
      disabled: flag('Disabled'),
      label: textField('Accessible name'),
      favorite: flag('Initially selected'),
    },
    defaults: { ...buttonEffectsDefaults, label: 'Favorite', disabled: false, favorite: false },
    preview: (props, options) => (
      <IconButtonExample key={String(props.favorite)} {...props} {...options} />
    ),
    code: (props) => usage('icon-button', props, ['favorite']),
  },
]
