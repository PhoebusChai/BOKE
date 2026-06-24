<script setup>
import { ref, watch, onUnmounted, nextTick } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
  startIndex: {
    type: Number,
    default: 0,
  },
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const activeIndex = ref(0)
const dialogRef = ref(null)

function clampIndex(index) {
  if (!props.images.length) return 0
  return Math.min(Math.max(index, 0), props.images.length - 1)
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      activeIndex.value = clampIndex(props.startIndex)
      document.body.style.overflow = 'hidden'
      await nextTick()
      dialogRef.value?.focus()
    } else {
      document.body.style.overflow = ''
    }
  },
)

watch(
  () => props.startIndex,
  (index) => {
    if (props.open) {
      activeIndex.value = clampIndex(index)
    }
  },
)

onUnmounted(() => {
  document.body.style.overflow = ''
})

function close() {
  emit('close')
}

function prev() {
  if (activeIndex.value > 0) activeIndex.value -= 1
}

function next() {
  if (activeIndex.value < props.images.length - 1) activeIndex.value += 1
}

function onKeydown(event) {
  if (!props.open) return
  if (event.key === 'Escape') close()
  if (event.key === 'ArrowLeft') prev()
  if (event.key === 'ArrowRight') next()
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && images.length"
      ref="dialogRef"
      class="life-record-gallery"
      role="dialog"
      aria-modal="true"
      aria-label="查看图片"
      tabindex="-1"
      @keydown="onKeydown"
    >
      <button
        type="button"
        class="life-record-gallery-backdrop"
        aria-label="关闭"
        @click="close"
      />

      <button
        type="button"
        class="life-record-gallery-close"
        aria-label="关闭"
        @click="close"
      >
        <X :size="22" />
      </button>

      <p class="life-record-gallery-counter">
        {{ activeIndex + 1 }} / {{ images.length }}
      </p>

      <button
        v-if="activeIndex > 0"
        type="button"
        class="life-record-gallery-nav life-record-gallery-nav--prev"
        aria-label="上一张"
        @click="prev"
      >
        <ChevronLeft :size="28" />
      </button>

      <img
        class="life-record-gallery-image"
        :src="images[activeIndex]"
        :alt="`图片 ${activeIndex + 1}`"
      />

      <button
        v-if="activeIndex < images.length - 1"
        type="button"
        class="life-record-gallery-nav life-record-gallery-nav--next"
        aria-label="下一张"
        @click="next"
      >
        <ChevronRight :size="28" />
      </button>
    </div>
  </Teleport>
</template>
