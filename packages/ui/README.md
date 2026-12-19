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

本包保留编译分发入口。默认推荐通过 [Playground](https://akiyakiko.github.io/Komponents/) 的 Install 获取可编辑的 React 源码。深色主题在祖先节点添加 .dark 即可。
