# Komponents 组件扩展 v1.0

组件源码位于 [packages/ui/src/components](../packages/ui/src/components)，目录与 Registry ID 相同。下表链接指向实现。组件目录中的 `*.example.tsx`、`*.stories.tsx` 与测试展示组合用法。

## 新增组件

| ID                                                                                      | 导出与用法                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [file-picker](../packages/ui/src/components/file-picker/file-picker.tsx)                | `FilePicker`、`FilePickerProps`、`FileRejection`。通过 `value` 或 `defaultValue` 管理原始 `File[]`，用 `onValueChange` 取文件。支持 `multiple`、`accept`、`capture`、`maxFiles`、`maxSize`、`validate`、`onReject`、`variant`、`showFileList`、`disabled`、`loading`。 |
| [status-dot](../packages/ui/src/components/status-dot/status-dot.tsx)                   | `StatusDot` 支持 `variant`、`size`、`ring`、`pulse`。独立圆点传 `aria-label`，无名称且无内容时作为装饰。                                                                                                                                                               |
| [list](../packages/ui/src/components/list/list.tsx)                                     | `List` 通过 `ordered`、`variant`、`size`、`gap`、`stagger` 配置。`ListItem` 接收 `leading`、`title`、`description`、`trailing`、`truncate`、`selected`、`disabled`。传 `href` 渲染链接，单传 `onClick` 渲染按钮。独立操作放在 `trailing`。                             |
| [description-list](../packages/ui/src/components/description-list/description-list.tsx) | `DescriptionList` 支持 `layout`、`columns`、`variant`、`size`、`labelWidth`、`align`、`placeholder` 和 `stagger`。`DescriptionItem` 用 `label` 和 children 表示键值，可单独覆盖占位符和 `truncate`。空字符串、null、undefined 使用占位符，0 和 false 保留。            |
| [empty](../packages/ui/src/components/empty/empty.tsx)                                  | `Empty` 接收 `media` 或 `icon`、`title`、`description`、`action`、children。用 `size`、`layout`、`align`、`fill` 调整布局。                                                                                                                                            |

各组件和子组件均导出同名 Props 类型。FilePicker 的 `variant` 为 `button` 或 `dropzone`。单选替换，多选默认追加，设 `mode="replace"` 可覆盖。触发内容走 children 与 `triggerClassName`，避免嵌套按钮。取消选择和整批拒绝均保留已有文件。输入框重置以允许重选同一文件，提交时请从回调取得文件。组件不上传、不读取文件内容、不生成预览。客户端类型过滤不能代替接收端校验。

## 扩展与兼容

- [notification](../packages/ui/src/components/notification/notification.tsx) 保留 FIFO 队列。实时事件可配置 `position="top-right"`、`duration={3200}`、`maxVisible={4}`、`order="newest-first"`、`overflow="discard-oldest"`，关闭 `showProgress`、`closable` 和 `pauseOnHover`。排序从选定角落向内。空间不足时显示数量继续缩减。宽度和外层样式使用 `width`、`viewportClassName`。消息可传 ReactNode 或 `content`，非文本内容通过 `ariaLabel` 命名。`dedupeKey` 替换同键旧消息。永久消息可用 `dismiss(id)` 或 `clear()` 清除。读取消息的代码若假定 title 一定是字符串，请先检查类型。
- [scroll-area](../packages/ui/src/components/scroll-area/scroll-area.tsx) 默认保留双轴、描边、内边距与高度上限。侧栏建议使用 `variant="plain" orientation="vertical" className="flex-1 min-h-0"`。支持 `padding`、`contentClassName`、`viewportClassName`、`height`、`maxHeight` 和 `viewportRef`。
- [button](../packages/ui/src/components/button/button.tsx) 新增 `asChild`。单个子元素需转发属性和事件，链接专用属性和 ref 写在子元素上。沿用 children 组合图标，使用 `className="w-full"` 设置宽度。
- [avatar](../packages/ui/src/components/avatar/avatar.tsx) 新增四档 `size` 和 `AvatarStatus`。默认 md 仍为 48px。图片和回退内容各自裁切，状态点可用 `position` 切换四角。自定义头像内容需要自行控制裁切。
- [badge](../packages/ui/src/components/badge/badge.tsx) 新增 xs、`shape` 和 `appearance`。原有 `variant` 继续表示颜色语义，默认 rounded 与 soft。

## 验证入口

- [公共导出](../packages/ui/src/index.ts) 与 [共享样式](../packages/ui/src/styles/behavior.css)
- [Playground 示例](../apps/playground/src/demos/) 与 [属性面板](../apps/playground/src/components/preview/PropsPanel.tsx)
- [源码生成器](../scripts/komponents.mjs) 与 [AI 文档生成器](../apps/playground/scripts/ai.mjs)
- [场景回归](../tests/expansion.spec.ts) 与 [独立安装测试](../tests/source-install.spec.ts)

运行 `pnpm build` 生成组件安装项、Storybook 和 AI 文档。通过 `ai/index.json` 查找单组件的安装命令。组合示例可能还需要额外的组件，按示例安装命令选取即可。
