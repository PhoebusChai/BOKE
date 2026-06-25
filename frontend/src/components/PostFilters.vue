<script setup>
import { Search, Clock, Eye } from 'lucide-vue-next'

defineProps({
  tags: {
    type: Array,
    default: () => [],
  },
})

const keyword = defineModel('keyword', { type: String, default: '' })
const tag = defineModel('tag', { type: String, default: '' })
const sort = defineModel('sort', {
  type: String,
  default: 'latest',
  validator: (v) => ['latest', 'views'].includes(v),
})

const sortOptions = [
  { value: 'latest', label: '最新', icon: Clock },
  { value: 'views', label: '浏览最多', icon: Eye },
]
</script>

<template>
  <div class="post-filters">
    <label class="post-filters-search">
      <Search class="post-filters-search-icon" :size="16" :stroke-width="2" />
      <input
        v-model="keyword"
        class="email-subscribe-input post-filters-search-input"
        type="search"
        placeholder="搜索标题、摘要或标签…"
        autocomplete="off"
      />
    </label>

    <div class="post-filters-row">
      <div class="post-filters-tags" role="group" aria-label="按标签筛选">
        <button
          type="button"
          class="post-filters-tag"
          :class="{ 'post-filters-tag--active': !tag }"
          @click="tag = ''"
        >
          全部
        </button>
        <button
          v-for="item in tags"
          :key="item.name"
          type="button"
          class="post-filters-tag"
          :class="{ 'post-filters-tag--active': tag === item.name }"
          @click="tag = item.name"
        >
          <span class="post-tag-hash" aria-hidden="true">#</span>
          {{ item.name }}
          <span class="post-filters-tag-count">{{ item.count }}</span>
        </button>
      </div>

      <div class="post-filters-sort" role="group" aria-label="排序方式">
        <button
          v-for="option in sortOptions"
          :key="option.value"
          type="button"
          class="post-filters-sort-btn"
          :class="{ 'post-filters-sort-btn--active': sort === option.value }"
          @click="sort = option.value"
        >
          <component :is="option.icon" :size="15" :stroke-width="2" />
          {{ option.label }}
        </button>
      </div>
    </div>
  </div>
</template>
