<script setup>
import { computed } from 'vue'
import { Eye, Sparkles, Clock, FileText } from 'lucide-vue-next'
import { buildSiteStats } from '../data/siteStats'
import { formatCount } from '../utils/format'
import { posts } from '../data/posts'

const iconByLabel = {
  总访问量: Eye,
  今日访问: Sparkles,
  运行时长: Clock,
  文章: FileText,
}

const stats = computed(() =>
  buildSiteStats({ postCount: posts.length }).map((item) => ({
    ...item,
    icon: iconByLabel[item.label],
  })),
)

function displayValue(item) {
  return typeof item.value === 'number' ? formatCount(item.value) : item.value
}
</script>

<template>
  <ul class="site-stats">
    <li v-for="item in stats" :key="item.label" class="site-stats-item">
      <span class="site-stats-value">{{ displayValue(item) }}</span>
      <span class="site-stats-label-row">
        <component :is="item.icon" class="site-stats-icon" :size="14" :stroke-width="2" />
        <span class="site-stats-label">{{ item.label }}</span>
      </span>
    </li>
  </ul>
</template>
