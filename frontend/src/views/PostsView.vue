<script setup>
import PostList from '../components/PostList.vue'
import { posts } from '../data/posts'
</script>

<template>
  <section class="page">
    <header class="page-header">
      <h1>文章列表</h1>
      <p>示例数据，后续可替换为 API 或 Markdown 内容源。</p>
    </header>

    <PostList :posts="posts" variant="card" />
  </section>
</template>
