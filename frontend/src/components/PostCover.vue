<script setup>
import { ref, computed, watch } from 'vue'
import { ImageIcon } from 'lucide-vue-next'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
})

const loaded = ref(false)
const error = ref(false)

const showSkeleton = computed(
  () => !props.src || error.value || !loaded.value,
)

function onLoad() {
  loaded.value = true
  error.value = false
}

function onError() {
  loaded.value = false
  error.value = true
}

watch(
  () => props.src,
  () => {
    loaded.value = false
    error.value = false
  },
)
</script>

<template>
  <div class="post-cover">
    <div
      class="post-cover-skeleton"
      :class="{ 'post-cover-skeleton--active': showSkeleton }"
      aria-hidden="true"
    >
      <ImageIcon
        v-if="showSkeleton"
        class="post-cover-skeleton-icon"
        :size="28"
        :stroke-width="1.5"
      />
    </div>
    <img
      v-if="src && !error"
      class="post-cover-image"
      :class="{ 'post-cover-image--loaded': loaded }"
      :src="src"
      :alt="alt"
      loading="lazy"
      @load="onLoad"
      @error="onError"
    />
  </div>
</template>
