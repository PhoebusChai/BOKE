<script setup>
import { ref } from 'vue'
import LifeRecordGallery from './LifeRecordGallery.vue'

defineProps({
  html: {
    type: String,
    default: '',
  },
})

const contentRef = ref(null)
const galleryOpen = ref(false)
const galleryImages = ref([])
const galleryStartIndex = ref(0)

async function copyCode(button) {
  const block = button.closest('.code-block')
  const code = block?.querySelector('code')
  if (!code) return

  const label = button.querySelector('.code-block-copy-text')

  try {
    await navigator.clipboard.writeText(code.textContent)
    if (label) {
      const original = label.textContent
      label.textContent = '已复制'
      button.classList.add('is-copied')
      window.setTimeout(() => {
        label.textContent = original
        button.classList.remove('is-copied')
      }, 2000)
    }
  } catch {
    if (label) label.textContent = '复制失败'
  }
}

function openGallery(clickedImage) {
  const container = contentRef.value
  if (!container) return

  const images = [...container.querySelectorAll('img')].map((img) => img.src)
  if (!images.length) return

  galleryImages.value = images
  galleryStartIndex.value = Math.max(0, images.indexOf(clickedImage.src))
  galleryOpen.value = true
}

function onContentClick(event) {
  const button = event.target.closest('.code-block-copy')
  if (button) {
    copyCode(button)
    return
  }

  const image = event.target.closest('img')
  if (image && contentRef.value?.contains(image)) {
    openGallery(image)
  }
}

function closeGallery() {
  galleryOpen.value = false
}
</script>

<template>
  <div
    ref="contentRef"
    class="post-article-content"
    @click="onContentClick"
    v-html="html"
  />

  <LifeRecordGallery
    :open="galleryOpen"
    :images="galleryImages"
    :start-index="galleryStartIndex"
    @close="closeGallery"
  />
</template>
