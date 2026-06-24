import heroCover from '../assets/image/hero.jpg'

export const posts = [
  {
    id: 1,
    title: '搭建 Vue 3 博客前端',
    excerpt: '使用 Vite 初始化项目，接入 Vue Router 与 Lucide 图标库。',
    date: '2026-06-25',
    tags: ['Vue', '前端'],
    cover: heroCover,
    views: 1280,
    likes: 36,
  },
  {
    id: 2,
    title: '路由与页面组织方式',
    excerpt: '通过布局组件与嵌套路由，统一管理导航与页面切换。',
    date: '2026-06-20',
    tags: ['Router'],
    cover: '',
    views: 856,
    likes: 21,
  },
  {
    id: 3,
    title: '图标与 UI 细节',
    excerpt: 'Lucide 提供一致的线性图标风格，适合博客与内容站点。',
    date: '2026-06-15',
    tags: ['UI', 'Lucide'],
    cover: heroCover,
    views: 2340,
    likes: 58,
  },
]
