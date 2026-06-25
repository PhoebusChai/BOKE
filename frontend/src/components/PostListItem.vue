<script setup>
import { CalendarDays, Eye, Heart } from 'lucide-vue-next'
import PostCover from './PostCover.vue'
import PostTags from './PostTags.vue'
import { formatCount } from '../utils/format'

const props = defineProps({
  post: {
    type: Object,
    required: true,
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

const headingTag = props.variant === 'card' ? 'h2' : 'h3'
const showCoverResolved = props.showCover ?? props.variant === 'featured'
</script>

<template>
  <RouterLink :to="`/posts/${post.id}`" class="post-item-link">
    <article
      class="post-item"
      :class="`post-item--${variant}`"
    >
    <PostCover
      v-if="showCoverResolved"
      :src="post.cover"
      :alt="post.title"
    />

    <div class="post-item-body">
      <div class="post-item-meta">
        <span class="post-meta-stat">
          <CalendarDays :size="14" :stroke-width="2" />
          {{ post.date }}
        </span>
        <span class="post-meta-stat">
          <Eye :size="14" :stroke-width="2" />
          {{ formatCount(post.views) }}
        </span>
        <span class="post-meta-stat">
          <Heart :size="14" :stroke-width="2" />
          {{ formatCount(post.likes) }}
        </span>
      </div>

      <component :is="headingTag" class="post-item-title">
        {{ post.title }}
      </component>

      <p class="post-item-excerpt">{{ post.excerpt }}</p>

      <PostTags :tags="post.tags" />
    </div>
  </article>
  </RouterLink>
</template>
