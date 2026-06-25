<script setup>
import { ChevronDown, Code2, FileText, Layers, Route, Sparkles } from 'lucide-vue-next'
import heroImage from '../assets/image/hero.jpg'
import HomeProfileSidebar from '../components/HomeProfileSidebar.vue'
import PostHotRanking from '../components/PostHotRanking.vue'
import EmailSubscribe from '../components/EmailSubscribe.vue'
import FriendLinkApply from '../components/FriendLinkApply.vue'
import { posts } from '../data/posts'

const stack = [
  { icon: Code2, name: 'Vue 3', detail: 'Composition API · script setup · 响应式 UI' },
  { icon: Sparkles, name: 'Vite', detail: '极速开发体验与生产环境构建' },
  { icon: Route, name: 'Vue Router', detail: '嵌套路由、懒加载与页面组织' },
  { icon: FileText, name: 'Markdown', detail: '文章渲染、代码高亮与大纲导航' },
  { icon: Layers, name: 'Lucide', detail: '统一的线性图标视觉语言' },
]

const highlights = [
  '记录技术笔记、生活片段与个人思考',
  '支持深色模式、文章筛选与 Markdown 渲染',
  '布局与组件可继续扩展，便于对接后端',
]
</script>

<template>
  <div class="about-page">
    <section class="home-hero page-hero">
      <img class="home-hero-bg page-hero-bg" :src="heroImage" alt="" />
      <div class="home-hero-content">
        <p class="home-hero-eyebrow">About</p>
        <h1 class="home-hero-title">
          <span class="home-hero-title-accent">关于</span>我
        </h1>
        <p class="home-hero-desc">关于博客、技术与这个小角落</p>
      </div>
      <span class="home-hero-scroll" aria-hidden="true">
        <ChevronDown :size="22" />
      </span>
    </section>

    <section class="page home-body">
      <div class="posts-layout">
        <aside class="posts-layout-side posts-layout-side--left">
          <HomeProfileSidebar />
          <PostHotRanking :posts="posts" />
        </aside>

        <main class="posts-layout-main">
          <header class="home-latest-header">
            <div>
              <p class="eyebrow">About Me</p>
              <h2>博客介绍</h2>
            </div>
          </header>

          <div class="about-intro">
            <p>
              这里是 <strong>落叶无痕</strong> 的个人博客，前端位于
              <code>frontend/</code>，使用 Vite + Vue 3 构建。
              站点包含首页、文章、生活记录与关于页，样式统一、结构清晰，可直接对接 API 或静态内容源。
            </p>
          </div>

          <section class="about-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Highlights</p>
              <h3>站点特点</h3>
            </header>
            <ul class="about-highlights">
              <li v-for="item in highlights" :key="item">{{ item }}</li>
            </ul>
          </section>

          <section class="about-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Tech Stack</p>
              <h3>技术栈</h3>
            </header>
            <div class="about-stack-list">
              <article v-for="item in stack" :key="item.name" class="about-stack-item">
                <span class="about-stack-icon">
                  <component :is="item.icon" :size="18" :stroke-width="2" />
                </span>
                <div class="about-stack-body">
                  <h4>{{ item.name }}</h4>
                  <p>{{ item.detail }}</p>
                </div>
              </article>
            </div>
          </section>

          <FriendLinkApply />
        </main>

        <aside class="posts-layout-side posts-layout-side--right">
          <section class="posts-side-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Contact</p>
              <h3>联系方式</h3>
            </header>
            <ul class="about-contact-list">
              <li>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              </li>
              <li>
                <RouterLink to="/posts">浏览全部文章</RouterLink>
              </li>
              <li>
                <RouterLink to="/life">查看生活记录</RouterLink>
              </li>
            </ul>
          </section>

          <section class="posts-side-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Subscribe</p>
              <h3>订阅</h3>
            </header>
            <EmailSubscribe />
          </section>
        </aside>
      </div>
    </section>
  </div>
</template>
