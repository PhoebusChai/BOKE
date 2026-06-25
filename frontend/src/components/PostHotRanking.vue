<script setup>
import { computed } from 'vue'

const props = defineProps({
  posts: {
    type: Array,
    default: () => [],
  },
  limit: {
    type: Number,
    default: 5,
  },
})

const rankedPosts = computed(() =>
  [...props.posts]
    .sort((a, b) => b.views - a.views || b.likes - a.likes)
    .slice(0, props.limit),
)
</script>

<template>
  <section class="posts-side-section">
    <header class="home-site-column-header">
      <p class="eyebrow">Hot Posts</p>
      <h3>热点文章</h3>
    </header>

    <ol v-if="rankedPosts.length" class="post-hot-ranking">
      <li v-for="(post, index) in rankedPosts" :key="post.id" class="post-hot-item">
        <span
          class="post-hot-rank"
          :class="{ 'post-hot-rank--top': index < 3 }"
          aria-hidden="true"
        >
          {{ index + 1 }}
        </span>
        <RouterLink class="post-hot-title" :to="`/posts/${post.id}`">
          {{ post.title }}
        </RouterLink>
      </li>
    </ol>
    <p v-else class="home-site-empty">暂无文章</p>
  </section>
</template>
