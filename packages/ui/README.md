# @komponents/ui

React 19 组件库，提供 ESM、TypeScript 声明及编译后的组件样式。

```tsx
import '@komponents/ui/styles.css'
import { Button, Card, Stack } from '@komponents/ui'

export function Example() {
  return (
    <Card>
      <Stack>
        <Button variant="primary">Save</Button>
        <Button variant="outline">Cancel</Button>
      </Stack>
    </Card>
  )
}
```

导出 Button、Badge、Card、Input、Container、Stack、Grid、对应的 Props 类型和 `cn`。在祖先元素上添加 `.komponents-dark` 或 `.dark` 开启深色主题。导入一次 CSS 即可，不需要 Tailwind 构建工具。
