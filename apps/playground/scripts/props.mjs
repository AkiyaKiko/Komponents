import ts from 'typescript'

// Demo inputs that exercise a callback, a JSX slot or a transformed value.
const mappings = {
  'image-preview': { images: 'caption' },
  form: { fields: 'label', onSubmit: 'reject' },
  'date-picker': { value: 'controlled', defaultValue: 'initial', onValueChange: 'controlled' },
  calendar: { value: 'controlled', defaultValue: 'initial', onValueChange: 'controlled' },
  drawer: { open: 'trigger', onOpenChange: 'trigger' },
  'resizable-panels': { storageKey: 'persist' },
  command: { commands: 'grouped' },
  combobox: {
    items: 'grouped',
    loadOptions: 'asyncSearch',
    renderOption: 'custom',
    value: 'controlled',
    defaultValue: 'initial',
    onValueChange: 'controlled',
  },
  'icon-button': { 'aria-label': 'label' },
  list: { href: 'interaction', onClick: 'interaction' },
  empty: { media: 'showMedia', icon: 'showIcon', action: 'showAction' },
  'file-picker': {
    value: 'controlled',
    defaultValue: 'seed',
    capture: 'captureMode',
    validate: 'rejectEmpty',
    onValueChange: 'controlled',
    onReject: 'rejectEmpty',
  },
  'scroll-area': { viewportRef: 'showScrollAction' },
  'aspect-ratio': { ratio: 'width' },
  'page-progress': { active: 'automatic' },
  textarea: { onValueChange: 'showOutput' },
  slider: { labels: 'range', formatValue: 'suffix' },
  progress: { formatValue: 'valueFormat' },
  table: { data: 'controlled', defaultData: 'controlled', onDataChange: 'controlled' },
  notification: { content: 'customContent' },
}
export function inspectProps(entry, api) {
  const { controls, defaults, id } = entry
  const file = ts.createSourceFile(id + '.d.ts', api, ts.ScriptTarget.Latest, true)
  const names = file.statements
    .flatMap((node) => {
      if (!ts.getModifiers(node)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) return []
      if (ts.isFunctionDeclaration(node) && node.name) return [node.name.text]
      if (ts.isVariableStatement(node))
        return node.declarationList.declarations.map((d) => d.name.getText(file))
      return []
    })
    .filter((name) => /^[A-Z]|^use[A-Z]/.test(name))
  const fields = []
  const review = []
  const aliases = new Map()
  const keys = new Map()
  for (const node of file.statements)
    if (ts.isVariableStatement(node)) {
      for (const decl of node.declarationList.declarations)
        if (decl.type && ts.isTypeLiteralNode(decl.type)) {
          keys.set(
            'keyof typeof ' + decl.name.getText(file),
            decl.type.members.map((member) => member.name.getText(file).replace(/['"]/g, '')),
          )
        }
    }
  for (const node of file.statements)
    if (ts.isTypeAliasDeclaration(node)) aliases.set(node.name.text, node.type)
  function collect(node, owner) {
    if (ts.isPropertySignature(node) && node.type) {
      const key = node.name.getText(file).replace(/['"]/g, '')
      if (key === 'children' || owner === 'PrimitiveProps' || owner === 'ButtonPartProps') return
      const source =
        owner === 'DescriptionItemProps' && key === 'placeholder'
          ? 'itemPlaceholder'
          : (mappings[id]?.[key] ?? key)
      const control = controls[source]
      const raw = node.type.getText(file)
      const type =
        keys
          .get(raw)
          ?.map((value) => JSON.stringify(value))
          .join(' | ') ?? raw
      const union = aliases.get(type) ?? node.type
      const options = ts.isUnionTypeNode(union)
        ? union.types
            .filter(ts.isLiteralTypeNode)
            .map((t) => t.literal.text)
            .filter(Boolean)
        : (keys.get(raw) ?? [])
      if (!control) review.push(owner + '.' + key)
      else if (control.type === 'select' && key === source)
        for (const option of options)
          if (!control.options.map(String).includes(option))
            review.push(owner + '.' + key + ' missing ' + option)
      const existing = fields.find((f) => f.key === key && f.owner === owner)
      if (existing)
        existing.type =
          [existing.type, type].sort().join(' | ') === 'false | true'
            ? 'boolean'
            : existing.type + ' | ' + type
      else
        fields.push({
          owner,
          key,
          type,
          control:
            {
              'page-progress.active': 'Start / finish navigation',
              'aspect-ratio.ratio': 'Width units ÷ Height units',
              'file-picker.onReject': 'Rejected file count',
              'file-picker.onValueChange': 'Selected file count',
              'file-picker.defaultValue': 'Start with a sample file',
              'slider.labels': 'First and second thumb names',
            }[id + '.' + key] ?? control?.label,
          help: node.jsDoc?.[0]?.comment,
        })
      return
    }
    if (!ts.isFunctionTypeNode(node)) ts.forEachChild(node, (n) => collect(n, owner))
  }
  for (const node of file.statements) {
    if (
      (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) &&
      (/Props$/.test(node.name.text) ||
        ['NotificationMessage', 'TableMark'].includes(node.name.text))
    )
      collect(node, node.name.text)
    if (ts.isVariableStatement(node))
      for (const decl of node.declarationList.declarations)
        if (decl.name.getText(file) === 'styles' && decl.type && ts.isFunctionTypeNode(decl.type))
          collect(decl.type.parameters[0], entry.title + 'Props')
  }
  for (const [key, control] of Object.entries(controls)) {
    if (
      !(key in defaults) ||
      (control.type === 'select' && !control.options.includes(defaults[key]))
    )
      review.push('invalid default ' + key)
  }
  if (review.length) throw Error(id + ' demo coverage: ' + review.join(', '))
  return { names, fields }
}
