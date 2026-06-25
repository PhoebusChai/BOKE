<script setup>
import { computed, ref, watch } from 'vue'
import { Heart } from 'lucide-vue-next'
import { formatCount } from '../utils/format'

const props = defineProps({
  postId: {
    type: Number,
    required: true,
  },
  likes: {
    type: Number,
    default: 0,
  },
})

function storageKey(id) {
  return `boke-post-liked-${id}`
}

const liked = ref(false)

watch(
  () => props.postId,
  (id) => {
    liked.value = localStorage.getItem(storageKey(id)) === '1'
  },
  { immediate: true },
)

const displayLikes = computed(() => props.likes + (liked.value ? 1 : 0))

function toggleLike() {
  liked.value = !liked.value
  if (liked.value) {
    localStorage.setItem(storageKey(props.postId), '1')
  } else {
    localStorage.removeItem(storageKey(props.postId))
  }
}
</script>

<template>
  <div class="post-article-like">
    <button
      type="button"
      class="post-article-like-btn"
      :class="{ 'is-liked': liked }"
      :aria-pressed="liked"
      @click="toggleLike"
    >
      <Heart
        :size="22"
        :stroke-width="2"
        :fill="liked ? 'currentColor' : 'none'"
      />
    </button>
    <p class="post-article-like-text">
      {{ liked ? '感谢你的点赞' : '觉得有用？点个赞吧' }}
    </p>
    <span class="post-article-like-count">{{ formatCount(displayLikes) }} 人点赞</span>
  </div>
</template>
