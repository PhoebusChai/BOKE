<script setup>
import { Code2, Layers, Route } from 'lucide-vue-next'

const stack = [
  { icon: Code2, name: 'Vue 3', detail: 'Composition API + script setup' },
  { icon: Route, name: 'Vue Router', detail: '嵌套路由与懒加载页面' },
  { icon: Layers, name: 'Lucide', detail: 'lucide-vue-next 图标组件' },
]
</script>

<template>
  <section class="page">
    <header class="page-header">
      <h1>关于 BoKe</h1>
      <p>一个可继续扩展的个人博客前端脚手架。</p>
    </header>

    <div class="about-panel">
      <p>
        项目目录位于 <code>frontend/</code>，使用 Vite 作为构建工具。
        当前包含首页、文章列表与关于页，路由与布局已打通，可直接对接后端接口或静态内容。
      </p>
    </div>

    <div class="stack-list">
      <article v-for="item in stack" :key="item.name" class="stack-item">
        <component :is="item.icon" :size="20" :stroke-width="2" />
        <div>
          <h2>{{ item.name }}</h2>
          <p>{{ item.detail }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
