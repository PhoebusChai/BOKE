<script setup>
defineProps({
  outline: {
    type: Array,
    default: () => [],
  },
})

function scrollToHeading(id) {
  const el = document.getElementById(id)
  if (!el) return

  const top = el.getBoundingClientRect().top + window.scrollY - 88
  window.scrollTo({ top, behavior: 'smooth' })
}
</script>

<template>
  <nav v-if="outline.length" class="post-outline" aria-label="文章大纲">
    <header class="home-site-column-header">
      <p class="eyebrow">Outline</p>
      <h3>文章大纲</h3>
    </header>

    <ol class="post-outline-list">
      <li
        v-for="item in outline"
        :key="item.id"
        class="post-outline-item"
        :class="`post-outline-item--h${item.level}`"
      >
        <button type="button" class="post-outline-link" @click="scrollToHeading(item.id)">
          {{ item.text }}
        </button>
      </li>
    </ol>
  </nav>
</template>
