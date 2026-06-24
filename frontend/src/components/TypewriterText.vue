<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  texts: {
    type: Array,
    required: true,
  },
  typeSpeed: {
    type: Number,
    default: 120,
  },
  deleteSpeed: {
    type: Number,
    default: 60,
  },
  pauseEnd: {
    type: Number,
    default: 2000,
  },
  pauseStart: {
    type: Number,
    default: 400,
  },
})

const displayText = ref('')
let textIndex = 0
let charIndex = 0
let deleting = false
let timer = null

function schedule(nextDelay) {
  clearTimeout(timer)
  timer = setTimeout(tick, nextDelay)
}

function tick() {
  const list = props.texts
  if (!list.length) return

  const current = list[textIndex]

  if (!deleting) {
    charIndex += 1
    displayText.value = current.slice(0, charIndex)

    if (charIndex >= current.length) {
      schedule(props.pauseEnd)
      deleting = true
      return
    }

    schedule(props.typeSpeed)
    return
  }

  charIndex -= 1
  displayText.value = current.slice(0, charIndex)

  if (charIndex <= 0) {
    deleting = false
    textIndex = (textIndex + 1) % list.length
    schedule(props.pauseStart)
    return
  }

  schedule(props.deleteSpeed)
}

function start() {
  displayText.value = ''
  textIndex = 0
  charIndex = 0
  deleting = false
  if (props.texts.length) schedule(props.pauseStart)
}

onMounted(start)

onUnmounted(() => {
  clearTimeout(timer)
})

watch(
  () => props.texts,
  () => start(),
  { deep: true },
)
</script>

<template>
  <span class="typewriter">
    <span class="typewriter-text">{{ displayText }}</span>
    <span class="typewriter-cursor" aria-hidden="true" />
  </span>
</template>
