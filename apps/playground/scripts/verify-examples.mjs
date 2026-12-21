import { resolve } from 'node:path'
import { log } from 'node:console'
import ts from 'typescript'

// Compile copied TSX against real public declarations. No files are written.
export function verifyExamples(entries, usageCode, app) {
  const files = new Map()
  const paths = {}
  for (const entry of entries) {
    const { id, controls, defaults } = entry
    paths['@/components/ui/' + id] = [
      resolve(app, '../../packages/ui/dist/components', id, id + '.d.ts'),
    ]
    const add = (key, values) => {
      const source = usageCode(entry, values)
      const path = resolve(app, 'src', 'demo-' + id + '-' + key + '.tsx').replaceAll('\\', '/')
      files.set(path, source)
    }
    add('default', defaults)
    for (const [key, control] of Object.entries(controls)) {
      const values =
        control.type === 'select'
          ? control.options
          : control.type === 'boolean'
            ? [!defaults[key]]
            : control.type === 'text'
              ? ['A & "B" {C}']
              : [control.min]
      for (const [index, value] of values.entries()) {
        if (value !== defaults[key]) add(key + '-' + index, { ...defaults, [key]: value })
      }
    }
  }
  const options = {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2023,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    paths,
    types: [],
  }
  const host = ts.createCompilerHost(options)
  const read = host.readFile
  host.readFile = (path) => files.get(path) ?? read(path)
  const program = ts.createProgram([...files.keys()], options, host)
  const errors = ts.getPreEmitDiagnostics(program)
  if (errors.length) throw Error(ts.formatDiagnostics(errors.slice(0, 20), host))
  log('Checked ' + files.size + ' Playground snippets')
}
