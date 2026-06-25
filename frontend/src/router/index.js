import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/MainLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('../views/HomeView.vue'),
          meta: { title: '首页' },
        },
        {
          path: 'posts',
          name: 'posts',
          component: () => import('../views/PostsView.vue'),
          meta: { title: '文章' },
        },
        {
          path: 'posts/:id',
          name: 'post-detail',
          component: () => import('../views/PostDetailView.vue'),
          meta: { title: '文章详情' },
        },
        {
          path: 'life',
          name: 'life',
          component: () => import('../views/LifeRecordsView.vue'),
          meta: { title: '生活记录' },
        },
        {
          path: 'about',
          name: 'about',
          component: () => import('../views/AboutView.vue'),
          meta: { title: '关于' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: '页面未找到' },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · 落叶无痕的博客` : '落叶无痕的博客'
})

export default router
