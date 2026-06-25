<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown } from 'lucide-vue-next'
import articleHeroImage from '../assets/image/article-hero.jpg'
import PostList from '../components/PostList.vue'
import PostFilters from '../components/PostFilters.vue'
import PostHotRanking from '../components/PostHotRanking.vue'
import HomeProfileSidebar from '../components/HomeProfileSidebar.vue'
import EmailSubscribe from '../components/EmailSubscribe.vue'
import Pagination from '../components/Pagination.vue'
import { posts } from '../data/posts'
import { collectPostTags } from '../utils/postTags'
import { filterPosts } from '../utils/filterPosts'
import { paginateItems } from '../utils/paginate'

const PAGE_SIZE = 5

const route = useRoute()
const tags = computed(() => collectPostTags(posts))

const keyword = ref('')
const selectedTag = ref(typeof route.query.tag === 'string' ? route.query.tag : '')
const sortBy = ref('latest')
const currentPage = ref(1)

const filteredPosts = computed(() =>
  filterPosts(posts, {
    keyword: keyword.value,
    tag: selectedTag.value,
    sort: sortBy.value,
  }),
)

const paginatedPosts = computed(() =>
  paginateItems(filteredPosts.value, currentPage.value, PAGE_SIZE),
)

const displayPosts = computed(() => paginatedPosts.value.items)

watch([keyword, selectedTag, sortBy], () => {
  currentPage.value = 1
})

watch(
  () => route.query.tag,
  (tag) => {
    selectedTag.value = typeof tag === 'string' ? tag : ''
  },
)

watch(filteredPosts, () => {
  if (currentPage.value > paginatedPosts.value.totalPages) {
    currentPage.value = paginatedPosts.value.totalPages
  }
})
</script>

<template>
  <div class="posts-page">
    <section class="home-hero page-hero">
      <img class="home-hero-bg page-hero-bg" :src="articleHeroImage" alt="" />
      <div class="home-hero-content">
        <p class="home-hero-eyebrow">Articles</p>
        <h1 class="home-hero-title">
          <span class="home-hero-title-accent">全部</span>文章
        </h1>
        <p class="home-hero-desc">技术笔记、思考与代码片段的归档</p>
      </div>
      <span class="home-hero-scroll" aria-hidden="true">
        <ChevronDown :size="22" />
      </span>
    </section>

    <section class="page home-body">
      <div class="posts-layout">
        <aside class="posts-layout-side posts-layout-side--left">
          <HomeProfileSidebar />

          <PostHotRanking :posts="posts" />
        </aside>

        <main class="posts-layout-main">
          <header class="home-latest-header">
            <div>
              <p class="eyebrow">All Posts</p>
              <h2>文章列表</h2>
            </div>
            <span class="posts-count">
              共 {{ filteredPosts.length }} / {{ posts.length }} 篇
            </span>
          </header>

          <PostFilters
            v-model:keyword="keyword"
            v-model:tag="selectedTag"
            v-model:sort="sortBy"
            :tags="tags"
          />

          <PostList v-if="displayPosts.length" :posts="displayPosts" variant="featured" />
          <p v-else class="posts-empty">未找到匹配的文章，试试调整搜索或筛选条件</p>

          <Pagination
            v-model:page="currentPage"
            :total="filteredPosts.length"
            :page-size="PAGE_SIZE"
          />
        </main>

        <aside class="posts-layout-side posts-layout-side--right">
          <section class="posts-side-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Tags</p>
              <h3>标签</h3>
            </header>
            <ul v-if="tags.length" class="home-tag-cloud">
              <li v-for="item in tags" :key="item.name">
                <button
                  type="button"
                  class="home-tag-cloud-item"
                  :class="{ 'home-tag-cloud-item--active': selectedTag === item.name }"
                  @click="selectedTag = selectedTag === item.name ? '' : item.name"
                >
                  <span class="post-tag-hash" aria-hidden="true">#</span>
                  {{ item.name }}
                  <span class="home-tag-count">{{ item.count }}</span>
                </button>
              </li>
            </ul>
            <p v-else class="home-site-empty">暂无标签</p>
          </section>

          <section class="posts-side-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Subscribe</p>
              <h3>订阅</h3>
            </header>
            <EmailSubscribe />
          </section>
        </aside>
      </div>
    </section>
  </div>
</template>
