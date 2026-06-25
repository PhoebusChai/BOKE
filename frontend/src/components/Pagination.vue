<script setup>
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { getVisiblePages } from '../utils/paginate'

const props = defineProps({
  total: {
    type: Number,
    required: true,
  },
  pageSize: {
    type: Number,
    default: 10,
  },
})

const page = defineModel('page', {
  type: Number,
  default: 1,
})

const totalPages = computed(() =>
  props.total > 0 ? Math.ceil(props.total / props.pageSize) : 0,
)

const visiblePages = computed(() =>
  getVisiblePages(page.value, totalPages.value),
)

const showPagination = computed(() => totalPages.value > 1)

function goTo(nextPage) {
  const target = Math.min(Math.max(1, nextPage), totalPages.value)
  page.value = target
}
</script>

<template>
  <nav
    v-if="showPagination"
    class="pagination"
    aria-label="文章分页"
  >
    <button
      type="button"
      class="pagination-btn pagination-btn--nav"
      :disabled="page <= 1"
      aria-label="上一页"
      @click="goTo(page - 1)"
    >
      <ChevronLeft :size="18" :stroke-width="2" />
    </button>

    <template v-for="(item, index) in visiblePages" :key="index">
      <span v-if="item === null" class="pagination-ellipsis" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="pagination-btn"
        :class="{ 'pagination-btn--active': item === page }"
        :aria-label="`第 ${item} 页`"
        :aria-current="item === page ? 'page' : undefined"
        @click="goTo(item)"
      >
        {{ item }}
      </button>
    </template>

    <button
      type="button"
      class="pagination-btn pagination-btn--nav"
      :disabled="page >= totalPages"
      aria-label="下一页"
      @click="goTo(page + 1)"
    >
      <ChevronRight :size="18" :stroke-width="2" />
    </button>
  </nav>
</template>
