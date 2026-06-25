/** 文章正文 Markdown，后续可替换为文件或 API */
import heroCover from '../assets/image/hero.jpg'

export const postContents = {
  1: `
这篇文章记录博客前端的初始化过程，目标是用尽量轻量的技术栈搭出一个可扩展的个人站点。

## 初始化项目

使用 Vite 创建 Vue 3 项目，默认采用 \`script setup\` 与 Composition API，便于按功能拆分逻辑。

\`\`\`bash
npm create vite@latest frontend -- --template vue
cd frontend
npm install
npm install vue-router lucide-vue-next
\`\`\`

## 路由与布局

通过嵌套路由将导航栏、页脚放在 \`MainLayout\` 中，页面组件只关注自身内容区域，结构更清晰。

## 图标与视觉

全站使用 Lucide 线性图标，风格统一；主题色定为青绿色，配合大量留白，整体偏扁平、干净。

> 好的博客前端不必一次做完，先把骨架搭稳，再逐步补文章、生活记录与订阅等模块。
`,
  2: `
路由决定了用户如何在站点中移动。对于内容型博客，推荐「布局 + 子页面」的嵌套结构。

## 嵌套路由

父路由挂载布局组件，子路由渲染具体页面。切换页面时导航栏不重复加载，体验更连贯。

## 懒加载

页面组件使用动态 \`import()\`，首屏只加载必要资源，其余页面按需下载。

- 首页、文章列表、详情页分别独立打包
- 路由 \`scrollBehavior\` 回到顶部
- \`meta.title\` 驱动文档标题
`,
  3: `
图标与间距决定了站点是否「精致」。Lucide 提供一致的 24px 网格线性图标，非常适合博客场景。

## 使用方式

安装 \`lucide-vue-next\` 后按组件引入，可控制 \`size\` 与 \`stroke-width\`，比字体图标更易对齐。

## 细节建议

统计信息、标签、按钮中的图标尺寸保持统一；颜色优先使用 \`currentColor\` 或主题色，减少硬编码。
`,
  13: `
# Markdown 全语法测试

本文用于验证博客 Markdown 渲染能力，涵盖常见语法与扩展特性。

## 文本强调

普通段落。**粗体文本**、*斜体文本*、***粗斜体***、~~删除线~~、++下划线++、==高亮标记==。

行内代码：\`const answer = 42\`；缩写：*[HTML]: Hyper Text Markup Language。

上标 E = mc^2^ 与下标 H~2~O 示例。

## 链接与图片

[访问 Vue 官网](https://vuejs.org)

![示例封面](${heroCover})

## 列表

### 无序列表

- 第一项
- 第二项
  - 嵌套子项 A
  - 嵌套子项 B
- 第三项

### 有序列表

1. 初始化项目
2. 编写 Markdown
3. 渲染并预览

### 任务列表

- [x] 标题与段落
- [x] 代码块高亮
- [ ] 接入服务端评论

## 引用

> 这是一级引用。
>
> > 这是嵌套引用，适合展示补充说明。

## 代码块

\`\`\`javascript
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
\`\`\`

\`\`\`bash
npm run dev
npm run build
\`\`\`

## 表格

| 语法 | 说明 | 状态 |
| ---- | ---- | ---- |
| 标题 | h1-h6 | 已支持 |
| 列表 | 有序/无序/任务 | 已支持 |
| 表格 | GFM 风格 | 已支持 |

## 分割线

上文与下文之间可以使用分割线：

---

## 定义列表

术语一
: 这是术语一的定义说明。

术语二
: 支持多行定义。
: 也可以有多个定义项。

## 提示容器

::: tip
这是一个 **提示块**，适合展示补充技巧。
:::

::: warning
这是一个 **警告块**，适合展示注意事项。
:::

## 脚注

Markdown 支持脚注语法[^note]。

[^note]: 这是脚注内容，会渲染在文章底部。

## 四级标题示例

#### 更细的段落层级

用于验证大纲与锚点跳转是否正常。
`,
}

export function getPostContent(post) {
  if (!post) return ''

  if (postContents[post.id]) {
    return postContents[post.id].trim()
  }

  return `
${post.excerpt}

## 正文

这是示例正文内容。接入 Markdown 或 CMS 后，此处将展示完整文章。

你可以继续完善数据层，把 \`content\` 字段对接到真实内容源。
`.trim()
}
