import MarkdownIt from 'markdown-it'
import multimdTable from 'markdown-it-multimd-table'
import markdownItMark from 'markdown-it-mark'
import markdownItSub from 'markdown-it-sub'
import markdownItSup from 'markdown-it-sup'
import markdownItDeflist from 'markdown-it-deflist'
import markdownItFootnote from 'markdown-it-footnote'
import markdownItAbbr from 'markdown-it-abbr'
import markdownItIns from 'markdown-it-ins'
import markdownItTaskLists from 'markdown-it-task-lists'
import markdownItContainer from 'markdown-it-container'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
})

md.use(multimdTable, {
  multiline: true,
  rowspan: true,
  headerless: true,
})
md.use(markdownItMark)
md.use(markdownItSub)
md.use(markdownItSup)
md.use(markdownItDeflist)
md.use(markdownItFootnote)
md.use(markdownItAbbr)
md.use(markdownItIns)
md.use(markdownItTaskLists, { enabled: true })
md.use(markdownItContainer, 'tip', {
  validate: (params) => params.trim().startsWith('tip'),
  render: (tokens, idx) =>
    tokens[idx].nesting === 1
      ? '<div class="md-container md-container--tip">\n'
      : '</div>\n',
})
md.use(markdownItContainer, 'warning', {
  validate: (params) => params.trim().startsWith('warning'),
  render: (tokens, idx) =>
    tokens[idx].nesting === 1
      ? '<div class="md-container md-container--warning">\n'
      : '</div>\n',
})

function strikethroughPlugin(markdown) {
  markdown.inline.ruler.before('emphasis', 'strikethrough', (state, silent) => {
    const start = state.pos
    if (state.src.slice(start, start + 2) !== '~~') return false

    const end = state.src.indexOf('~~', start + 2)
    if (end === -1) return false

    if (silent) return true

    const content = state.src.slice(start + 2, end)
    state.push('s_open', 's', 1)
    const token = state.push('text', '', 0)
    token.content = content
    state.push('s_close', 's', -1)
    state.pos = end + 2
    return true
  })
}

md.use(strikethroughPlugin)

md.renderer.rules.fence = (tokens, idx) => {
  const token = tokens[idx]
  const info = token.info ? token.info.trim() : ''
  const lang = info.split(/\s+/)[0]
  const langClass = lang ? ` class="language-${md.utils.escapeHtml(lang)}"` : ''
  const langLabel = md.utils.escapeHtml(formatCodeLang(lang))
  const escaped = md.utils.escapeHtml(token.content)

  return `<div class="code-block"><div class="code-block-toolbar"><span class="code-block-dots" aria-hidden="true"><span class="code-block-dot code-block-dot--red"></span><span class="code-block-dot code-block-dot--yellow"></span><span class="code-block-dot code-block-dot--green"></span></span><div class="code-block-toolbar-right"><span class="code-block-lang">${langLabel}</span><button type="button" class="code-block-copy" aria-label="复制代码"><svg class="code-block-copy-icon code-block-copy-icon--default" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><svg class="code-block-copy-icon code-block-copy-icon--done" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span class="code-block-copy-text">复制</span></button></div></div><pre><code${langClass}>${escaped}</code></pre></div>\n`
}

const CODE_LANG_LABELS = {
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  bash: 'Bash',
  sh: 'Shell',
  shell: 'Shell',
  json: 'JSON',
  html: 'HTML',
  css: 'CSS',
  vue: 'Vue',
  python: 'Python',
  py: 'Python',
}

function formatCodeLang(lang) {
  if (!lang) return 'Plain Text'
  const key = lang.toLowerCase()
  return CODE_LANG_LABELS[key] ?? lang
}

function makeSlug(text, slugCounts) {
  let base =
    text
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\u4e00-\u9fa5-]/g, '') || 'section'

  const count = slugCounts.get(base) || 0
  slugCounts.set(base, count + 1)
  return count ? `${base}-${count}` : base
}

/** 从 Markdown 提取 h2-h4 大纲 */
export function extractOutline(markdown = '') {
  const outline = []
  const slugCounts = new Map()
  const regex = /^(#{2,4})\s+(.+)$/gm
  let match = regex.exec(markdown)

  while (match) {
    outline.push({
      level: match[1].length,
      text: match[2].trim(),
      id: makeSlug(match[2], slugCounts),
    })
    match = regex.exec(markdown)
  }

  return outline
}

/** 渲染 Markdown 并为 h2-h4 注入与大纲一致的锚点 id */
export function renderMarkdown(markdown = '') {
  const outline = extractOutline(markdown)
  let headingIndex = 0

  const defaultHeadingOpen =
    md.renderer.rules.heading_open
    ?? ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]

    if (
      ['h2', 'h3', 'h4'].includes(token.tag)
      && headingIndex < outline.length
    ) {
      token.attrSet('id', outline[headingIndex].id)
      headingIndex += 1
    }

    return defaultHeadingOpen(tokens, idx, options, env, self)
  }

  const html = md.render(markdown)

  md.renderer.rules.heading_open = defaultHeadingOpen

  return html
}
