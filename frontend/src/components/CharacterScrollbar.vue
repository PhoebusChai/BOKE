<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCharacterScroll } from '../composables/useCharacterScroll'
import scrollCharacter from '../assets/image/scroll-character.png'

const props = defineProps({
  characterSrc: {
    type: String,
    default: scrollCharacter,
  },
})

const THUMB_SIZE = 96
const THUMB_OFFSET_X = 7
const trackRef = ref(null)
const dragging = ref(false)
const showScrollbar = ref(false)
const route = useRoute()

const {
  trackHeight,
  trackTop,
  isScrollable,
  update,
  scrollToProgress,
  getThumbTop,
} = useCharacterScroll(THUMB_SIZE)

const thumbTop = computed(() => getThumbTop())
const isVisible = computed(() => showScrollbar.value && isScrollable.value)

function getHeaderHeight() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-height')
  return Number.parseFloat(value) || 60
}

function getHeroMetrics() {
  const hero = document.querySelector('.home-hero')
  if (!hero) return null

  const rect = hero.getBoundingClientRect()
  const heroTop = rect.top + window.scrollY
  const heroEnd = heroTop + rect.height
  const headerHeight = getHeaderHeight()
  const heroPassY = Math.max(0, heroEnd - headerHeight)

  return {
    heroEnd,
    heroPassY,
    navPassedHero: rect.bottom <= headerHeight + 8,
  }
}

function updateVisibility() {
  if (route.name !== 'home') {
    showScrollbar.value = true
    update(0)
    return
  }

  const metrics = getHeroMetrics()
  if (!metrics) {
    showScrollbar.value = true
    update(0)
    return
  }

  const { heroPassY, navPassedHero } = metrics
  const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight

  if (!navPassedHero || maxScroll <= 0) {
    showScrollbar.value = false
    update(0)
    return
  }

  showScrollbar.value = true

  if (heroPassY < maxScroll) {
    update(heroPassY)
  } else {
    update(0)
  }
}

function onTrackClick(event) {
  if (dragging.value || !trackRef.value) return
  const rect = trackRef.value.getBoundingClientRect()
  const clickProgress = (event.clientY - rect.top) / rect.height
  scrollToProgress(clickProgress)
}

function onPointerDown(event) {
  dragging.value = true
  event.currentTarget.setPointerCapture(event.pointerId)
}

function onPointerMove(event) {
  if (!dragging.value || !trackRef.value) return
  const rect = trackRef.value.getBoundingClientRect()
  const dragProgress = (event.clientY - rect.top - THUMB_SIZE / 2) / (rect.height - THUMB_SIZE)
  scrollToProgress(dragProgress)
}

function onPointerUp(event) {
  dragging.value = false
  event.currentTarget.releasePointerCapture(event.pointerId)
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', updateVisibility, { passive: true })
  window.addEventListener('resize', updateVisibility, { passive: true })
  window.addEventListener('load', updateVisibility, { once: true })
})

watch(
  () => route.fullPath,
  () => {
    requestAnimationFrame(updateVisibility)
  },
)

onUnmounted(() => {
  dragging.value = false
  window.removeEventListener('scroll', updateVisibility)
  window.removeEventListener('resize', updateVisibility)
})
</script>

<template>
  <div
    v-show="isVisible"
    class="character-scrollbar"
    aria-hidden="true"
  >
    <div
      ref="trackRef"
      class="character-scrollbar-track"
      :style="{ top: `${trackTop}px`, height: `${trackHeight}px` }"
      @click="onTrackClick"
    >
      <div class="character-scrollbar-rail" aria-hidden="true">
        <svg
          class="character-scrollbar-rope"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="cartoonRope"
              width="12"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M6 0 C3.5 8 8.5 16 6 24 C3.5 32 8.5 32 6 32"
                stroke="#249a92"
                stroke-width="5.5"
                fill="none"
                stroke-linecap="round"
              />
              <path
                d="M6 0 C8.5 8 3.5 16 6 24 C8.5 32 3.5 32 6 32"
                stroke="#39c5bb"
                stroke-width="4.5"
                fill="none"
                stroke-linecap="round"
              />
              <path
                d="M6 1 C7.8 9 4.2 17 6 25"
                stroke="#8ee8df"
                stroke-width="1.5"
                fill="none"
                stroke-linecap="round"
                opacity="0.85"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cartoonRope)" />
        </svg>
      </div>
      <div
        class="character-scrollbar-thumb"
        :class="{ dragging }"
        :style="{
          top: `${thumbTop - trackTop}px`,
          transform: `translateX(calc(-50% + ${THUMB_OFFSET_X}px))`,
        }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <img :src="characterSrc" alt="" draggable="false" />
      </div>
    </div>
  </div>
</template>
