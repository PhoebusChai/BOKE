<script setup>
defineProps({
  tags: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <ul v-if="tags.length" class="post-tags">
    <li v-for="tag in tags" :key="tag" class="post-tag">
      <span class="post-tag-hash" aria-hidden="true">#</span>
      {{ tag }}
    </li>
  </ul>
</template>
