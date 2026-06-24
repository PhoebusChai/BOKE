<script setup>
import { ArrowLeft, FileQuestion } from 'lucide-vue-next'
</script>

<template>
  <section class="page not-found">
    <div class="not-found-icon">
      <FileQuestion :size="48" :stroke-width="1.5" />
    </div>
    <h1>404</h1>
    <p>抱歉，你访问的页面不存在。</p>
    <RouterLink class="button primary" to="/">
      <ArrowLeft :size="18" />
      返回首页
    </RouterLink>
  </section>
</template>
