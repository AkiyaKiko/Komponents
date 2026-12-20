'use client'

import {
  useEffect,
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type ComponentPropsWithRef as Props,
} from 'react'
import type { Editor } from '@tiptap/core'
import { motionProps, type MotionProps } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

export type TextareaProps = MotionProps &
  Props<'textarea'> & {
    /** Rich values are HTML. Plain values are text. Both support value, defaultValue and name. */
    richText?: boolean
    showToolbar?: boolean
    floatingToolbar?: boolean
    variant?: 'outline' | 'soft' | 'underline'
    onValueChange?: (value: string) => void
  }

const tools = [
  ['bold', 'Bold', 'M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 1 1 0 8H6z'],
  ['italic', 'Italic', 'M11 4h9M4 20h9M15 4 9 20'],
  ['underline', 'Underline', 'M6 4v7a6 6 0 0 0 12 0V4M4 21h16'],
  ['strike', 'Strikethrough', 'M17 6c-1-3-10-4-10 1 0 2 2 2 5 3m3 4c6 4-3 10-9 4M3 12h18'],
  ['code', 'Inline code', 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'],
  ['bulletList', 'Bullet list', 'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1'],
  ['orderedList', 'Numbered list', 'M10 6h11M10 12h11M10 18h11M3 5l2-1v5M3 15c0-3 5-2 3 1l-3 3h4'],
  ['blockquote', 'Quote', 'M4 5v14M10 8h10M10 13h8M10 18h5'],
  ['clear', 'Clear formatting', 'M4 5h13M11 5 7 19m7-5 6 6m0-6-6 6'],
] as const

function Toolbar({
  editor,
  floating = false,
  style,
}: {
  editor: Editor
  floating?: boolean
  style?: CSSProperties
}) {
  function run(command: string) {
    const chain = editor.chain().focus()
    if (command === 'clear') chain.unsetAllMarks().clearNodes().run()
    else if (command === 'bulletList') chain.toggleBulletList().run()
    else if (command === 'orderedList') chain.toggleOrderedList().run()
    else if (command === 'blockquote') chain.toggleBlockquote().run()
    else chain.toggleMark(command).run()
  }
  return (
    <div
      className="k-tools"
      role="toolbar"
      aria-label={floating ? 'Selection formatting' : 'Text formatting'}
      data-floating={floating || undefined}
      style={style}
    >
      {tools.map(([command, title, path]) =>
        floating && ['bulletList', 'orderedList', 'blockquote'].includes(command) ? null : (
          <button
            key={command}
            type="button"
            title={title}
            aria-label={title}
            aria-pressed={command === 'clear' ? undefined : editor.isActive(command)}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => run(command)}
          >
            <svg
              aria-hidden
              width="16"
              height="16"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={command === 'bold' ? 3 : 2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              <path d={path} />
            </svg>
          </button>
        ),
      )}
    </div>
  )
}

// The selection and the toolbar share a containing block, including inside scrolled dialogs.
function SelectionTools({ editor }: { editor: Editor }) {
  const [position, setPosition] = useState<CSSProperties>()
  useEffect(() => {
    const dom = editor.view.dom
    const frame = dom.parentElement!.parentElement!
    const doc = dom.ownerDocument
    const win = doc.defaultView!
    let raf = 0
    function update() {
      const selection = doc.getSelection()
      if (
        !selection?.rangeCount ||
        selection.isCollapsed ||
        !editor.isFocused ||
        !dom.contains(selection.anchorNode) ||
        !dom.contains(selection.focusNode)
      )
        return setPosition(undefined)
      const range = selection.getRangeAt(0)
      const rect = range.getBoundingClientRect()
      const firstLine = range.getClientRects()[0] ?? rect
      const box = frame.getBoundingClientRect()
      const view = dom.getBoundingClientRect()
      if (!box.width || rect.bottom < view.top || rect.top > view.bottom)
        return setPosition(undefined)
      const zoom = box.width / frame.offsetWidth
      const center = (firstLine.left + firstLine.width / 2 - box.left) / zoom
      const edge = Math.min(106, frame.clientWidth / 2)
      const above = (rect.top - box.top) / zoom
      const below = (rect.bottom - box.top) / zoom
      const flip = above < 44 && below + 48 < frame.clientHeight
      setPosition({
        left: Math.max(edge, Math.min(frame.clientWidth - edge, center)),
        top: flip ? below + 6 : Math.max(-box.top / zoom, above - 46),
      })
    }
    function schedule() {
      win.cancelAnimationFrame(raf)
      raf = win.requestAnimationFrame(update)
    }
    function dismiss(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        win.cancelAnimationFrame(raf)
        setPosition(undefined)
      }
    }
    schedule()
    doc.addEventListener('selectionchange', schedule)
    doc.addEventListener('scroll', schedule, true)
    win.addEventListener('resize', schedule)
    dom.addEventListener('keydown', dismiss)
    editor.on('blur', schedule).on('focus', schedule)
    return () => {
      win.cancelAnimationFrame(raf)
      doc.removeEventListener('selectionchange', schedule)
      doc.removeEventListener('scroll', schedule, true)
      win.removeEventListener('resize', schedule)
      dom.removeEventListener('keydown', dismiss)
      editor.off('blur', schedule).off('focus', schedule)
    }
  }, [editor])
  return position ? <Toolbar editor={editor} floating style={position} /> : null
}

type Draft = { text: string; html?: string }
const plainDocument = (text: string) => ({
  type: 'doc',
  content: text.split('\n').map((line) => ({
    type: 'paragraph',
    content: line ? [{ type: 'text', text: line }] : [],
  })),
})

const base =
  'komponents box-border w-full min-w-0 rounded-md border border-solid border-field-border bg-card text-base text-foreground font-sans aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50'
export function Textarea({
  richText = false,
  showToolbar = true,
  floatingToolbar = true,
  variant = 'outline',
  onValueChange,
  className,
  onChange,
  defaultValue,
  ...props
}: TextareaProps) {
  const draft = useRef<Draft | undefined>(undefined)
  const classes = cn(
    base,
    variant === 'soft' && 'bg-muted border-transparent',
    variant === 'underline' && 'border-0 border-b rounded-none bg-transparent',
    className,
  )
  if (!richText)
    return (
      <textarea
        {...motionProps(props)}
        defaultValue={props.value === undefined ? (draft.current?.text ?? defaultValue) : undefined}
        onChange={(e) => {
          const text = e.currentTarget.value
          draft.current = { text }
          onChange?.(e)
          onValueChange?.(text)
        }}
        className={cn(
          'komponents k-scroll px-3 min-h-24 resize-y py-2 placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
          classes,
        )}
      />
    )
  return (
    <RichTextarea
      {...props}
      className={classes}
      draft={draft}
      defaultValue={defaultValue}
      showToolbar={showToolbar}
      floatingToolbar={floatingToolbar}
      onChange={onChange}
      onValueChange={onValueChange}
    />
  )
}

function RichTextarea({
  draft,
  showToolbar,
  floatingToolbar,
  className,
  style,
  ref,
  rows = 4,
  disabled,
  readOnly,
  placeholder,
  motion,
  exitMotion,
  motionDuration,
  motionVisible,
  onValueChange,
  value,
  defaultValue,
  autoFocus,
  ...props
}: TextareaProps & { draft: { current: Draft | undefined } }) {
  const mount = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const attach = useCallback(
    (el: HTMLTextAreaElement | null) => {
      input.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )
  // Compare against the original controlled value, even when the editor normalizes its HTML.
  const applied = useRef<string | undefined>(undefined)
  const [editor, setEditor] = useState<Editor>()
  const [, redraw] = useState(0)
  const [failed, setFailed] = useState(false)
  const editable = !disabled && !readOnly
  const latest = useRef({ value, defaultValue, editable, autoFocus, onValueChange })
  useEffect(() => {
    latest.current = { value, defaultValue, editable, autoFocus, onValueChange }
  })
  useEffect(() => {
    const field = input.current!
    let disposed = false
    let instance: Editor | undefined
    const reset = (event: Event) =>
      queueMicrotask(() => {
        if (!instance || disposed || event.defaultPrevented) return
        const initial = String(latest.current.value ?? latest.current.defaultValue ?? '')
        instance.commands.setContent(initial, { emitUpdate: false })
        sync(instance, false)
      })
    const form = field.form
    function sync(ed: Editor, notify: boolean) {
      const html = ed.isEmpty ? '' : ed.getHTML()
      draft.current = { html, text: ed.getText({ blockSeparator: '\n' }) }
      if (notify) {
        applied.current = html
        // A native input event also reaches React onChange and the enclosing form.
        Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set?.call(
          field,
          html,
        )
        field.dispatchEvent(new Event('input', { bubbles: true }))
        latest.current.onValueChange?.(html)
      } else {
        applied.current =
          latest.current.value === undefined ? undefined : String(latest.current.value)
        field.value = html
      }
    }
    Promise.all([import('@tiptap/core'), import('@tiptap/starter-kit')])
      .then(([{ Editor }, { StarterKit }]) => {
        if (disposed) return
        const current = latest.current
        const saved = draft.current
        const content =
          current.value !== undefined
            ? String(current.value)
            : saved
              ? (saved.html ?? plainDocument(saved.text))
              : String(current.defaultValue ?? '')
        instance = new Editor({
          element: mount.current!,
          injectCSS: false,
          extensions: [
            StarterKit.configure({
              link: false,
              heading: false,
              codeBlock: false,
              horizontalRule: false,
              trailingNode: false,
            }),
          ],
          content,
          parseOptions: { preserveWhitespace: 'full' },
          editable: current.editable,
          autofocus: current.autoFocus && current.editable ? 'end' : false,
          editorProps: {
            attributes: {
              class: 'k-rich-body k-scroll',
              role: 'textbox',
              'aria-multiline': 'true',
            },
          },
          onUpdate: ({ editor }) => sync(editor, true),
          onTransaction: () => redraw((n) => n + 1),
        })
        sync(instance, false)
        form?.addEventListener('reset', reset)
        setEditor(instance)
      })
      .catch(() => {
        if (!disposed) setFailed(true)
      })
    return () => {
      disposed = true
      form?.removeEventListener('reset', reset)
      instance?.destroy()
    }
  }, [draft])
  useEffect(() => {
    if (!editor) return
    if (editor.isEditable !== editable) editor.setEditable(editable, false)
    const dom = editor.view.dom
    const attrs = {
      'aria-readonly': !!readOnly,
      'aria-disabled': !!disabled,
      'aria-required': !!props.required,
      'aria-invalid': props['aria-invalid'],
      'aria-label':
        props['aria-label'] ??
        (props['aria-labelledby']
          ? undefined
          : (input.current?.labels?.[0]?.textContent ?? placeholder)),
      'aria-labelledby': props['aria-labelledby'],
      'aria-describedby': props['aria-describedby'],
      'data-placeholder': placeholder,
      tabindex: disabled ? -1 : (props.tabIndex ?? 0),
    }
    for (const [key, val] of Object.entries(attrs)) {
      if (val == null) dom.removeAttribute(key)
      else if (dom.getAttribute(key) !== String(val)) dom.setAttribute(key, String(val))
    }
    if (value !== undefined && String(value) !== applied.current) {
      applied.current = String(value)
      editor.commands.setContent(String(value), { emitUpdate: false })
      draft.current = {
        html: editor.isEmpty ? '' : editor.getHTML(),
        text: editor.getText({ blockSeparator: '\n' }),
      }
      if (input.current) input.current.value = draft.current.html ?? ''
    }
  }, [editor, editable, readOnly, disabled, placeholder, props, value, draft])

  if (failed)
    return (
      <textarea
        {...props}
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        className={className}
        rows={rows}
      />
    )
  return (
    <div
      {...motionProps({
        motion,
        exitMotion,
        motionDuration,
        motionVisible,
        style: { ...style, '--k-lines': Math.max(1, rows) } as CSSProperties,
      })}
      className={cn('komponents k-rich', className)}
      aria-invalid={props['aria-invalid']}
      data-disabled={disabled || undefined}
      data-empty={!editor || editor.isEmpty}
    >
      <textarea
        {...props}
        ref={attach}
        aria-hidden
        tabIndex={-1}
        className="k-rich-field"
        defaultValue={value ?? defaultValue}
        readOnly={readOnly}
        disabled={disabled}
        onFocus={() => {
          if (editor?.isEditable) editor.commands.focus()
          else editor?.view.dom.focus()
        }}
      />
      <div ref={mount} className="k-rich-mount" />
      {editor && editable && showToolbar && <Toolbar editor={editor} />}
      {editor && editable && floatingToolbar && <SelectionTools editor={editor} />}
    </div>
  )
}
