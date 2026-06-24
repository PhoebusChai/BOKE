import { ref } from 'vue'

export function useCharacterScroll(thumbSize = 96) {
  const progress = ref(0)
  const trackHeight = ref(0)
  const trackTop = ref(0)
  const isScrollable = ref(false)
  const scrollStart = ref(0)

  function getHeaderHeight() {
    const value = getComputedStyle(document.documentElement).getPropertyValue('--header-height')
    return Number.parseFloat(value) || 60
  }

  function update(startOffset = 0) {
    scrollStart.value = startOffset

    const doc = document.documentElement
    const maxScroll = doc.scrollHeight - doc.clientHeight
    const scrollRange = maxScroll - startOffset

    isScrollable.value = maxScroll > 0 && scrollRange > 1

    if (isScrollable.value) {
      progress.value = Math.min(
        1,
        Math.max(0, (window.scrollY - startOffset) / scrollRange),
      )
    } else {
      progress.value = 0
    }

    const headerHeight = getHeaderHeight()
    trackTop.value = headerHeight + 12
    trackHeight.value = Math.max(0, window.innerHeight - trackTop.value - 24)
  }

  function scrollToProgress(value) {
    const doc = document.documentElement
    const maxScroll = doc.scrollHeight - doc.clientHeight
    const scrollRange = maxScroll - scrollStart.value
    const clamped = Math.min(1, Math.max(0, value))

    if (scrollRange <= 1) return

    window.scrollTo({
      top: scrollStart.value + clamped * scrollRange,
      behavior: 'auto',
    })
  }

  function getThumbTop() {
    const travel = Math.max(0, trackHeight.value - thumbSize)
    return trackTop.value + progress.value * travel
  }

  return {
    progress,
    trackHeight,
    trackTop,
    isScrollable,
    scrollStart,
    update,
    scrollToProgress,
    getThumbTop,
  }
}
