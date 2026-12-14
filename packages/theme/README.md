# Komponents 主题

`src/tokens.css` 管理基础尺寸、默认浅色值和语义颜色，`src/themes.css` 管理暗色覆盖。组件库构建时合并这两个文件。应用侧导入 `@komponents/ui/styles.css` 即可。

可以把 `.komponents-dark` 放在任意祖先节点上，也支持 `.dark`。在深色区域内使用 `.komponents-light` 可以恢复浅色。组件库不修改 body、页面字体或全局按钮样式。

在业务样式表中覆盖局部变量，建议同时设置背景、前景和交互状态。

```css
.portfolio {
  --komponents-primary: #466a60;
  --komponents-primary-hover: #39584f;
  --komponents-primary-foreground: #ffffff;
  --komponents-ring: #537e71;
  --komponents-radius-md: 0.5rem;
}
```

```tsx
<section className="komponents-light portfolio">
  <Button>Save</Button>
</section>
```

新增颜色时，在浅色和深色中都提供值，并在 `packages/ui/src/styles/index.css` 的 `@theme inline` 中映射语义类。重新运行 `pnpm build:ui`，确认导出的 CSS 可用。
