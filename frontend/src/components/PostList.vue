<script setup>
import PostListItem from './PostListItem.vue'

defineProps({
  posts: {
    type: Array,
    default: () => [],
  },
  variant: {
    type: String,
    default: 'featured',
    validator: (v) => ['featured', 'card'].includes(v),
  },
  showCover: {
    type: Boolean,
    default: undefined,
  },
})
</script>

<template>
  <div
    class="post-list"
    :class="`post-list--${variant}`"
  >
    <PostListItem
      v-for="post in posts"
      :key="post.id"
      :post="post"
      :variant="variant"
      :show-cover="showCover"
    />
  </div>
</template>
