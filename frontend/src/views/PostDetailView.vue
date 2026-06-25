<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, CalendarDays, Eye, Heart } from 'lucide-vue-next'
import PostArticleContent from '../components/PostArticleContent.vue'
import PostArticleLike from '../components/PostArticleLike.vue'
import PostCover from '../components/PostCover.vue'
import PostHotRanking from '../components/PostHotRanking.vue'
import PostComments from '../components/PostComments.vue'
import PostOutline from '../components/PostOutline.vue'
import HomeProfileSidebar from '../components/HomeProfileSidebar.vue'
import EmailSubscribe from '../components/EmailSubscribe.vue'
import { posts } from '../data/posts'
import { getPostContent } from '../data/postContents'
import { formatCount } from '../utils/format'
import { getPostById, getAdjacentPosts } from '../utils/posts'
import { extractOutline, renderMarkdown } from '../utils/markdown'

const route = useRoute()
const router = useRouter()

const post = computed(() => getPostById(route.params.id))

const markdown = computed(() => getPostContent(post.value))

const outline = computed(() => extractOutline(markdown.value))

const contentHtml = computed(() => renderMarkdown(markdown.value))

const adjacent = computed(() =>
  post.value ? getAdjacentPosts(post.value.id) : { prev: null, next: null },
)

watch(
  post,
  (value) => {
    if (!value && route.name === 'post-detail') {
      router.replace({ name: 'not-found' })
      return
    }

    if (value) {
      document.title = `${value.title} · 落叶无痕的博客`
    }
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="post" class="post-detail-page">
    <section class="page home-body">
      <div class="posts-layout">
        <aside class="posts-layout-side posts-layout-side--left">
          <HomeProfileSidebar />
          <PostComments :post-id="post.id" />
          <PostHotRanking :posts="posts" />
        </aside>

        <main class="posts-layout-main">
          <RouterLink class="post-detail-back" to="/posts">
            <ArrowLeft :size="16" :stroke-width="2" />
            返回文章列表
          </RouterLink>

          <article class="post-article">
            <header class="post-article-header">
              <p class="eyebrow">Article</p>
              <h1 class="post-article-title">{{ post.title }}</h1>
              <p class="post-article-excerpt">{{ post.excerpt }}</p>

              <div class="post-item-meta post-article-meta">
                <span class="post-meta-stat">
                  <CalendarDays :size="14" :stroke-width="2" />
                  {{ post.date }}
                </span>
                <span class="post-meta-stat">
                  <Eye :size="14" :stroke-width="2" />
                  {{ formatCount(post.views) }}
                </span>
                <span class="post-meta-stat">
                  <Heart :size="14" :stroke-width="2" />
                  {{ formatCount(post.likes) }}
                </span>
              </div>
            </header>

            <div v-if="post.cover" class="post-article-cover">
              <PostCover :src="post.cover" :alt="post.title" />
            </div>

            <PostArticleContent :html="contentHtml" />

            <div class="post-article-footer">
              <PostArticleLike :post-id="post.id" :likes="post.likes" />

              <nav class="post-article-nav" aria-label="文章导航">
              <RouterLink
                v-if="adjacent.prev"
                class="post-article-nav-link post-article-nav-link--prev"
                :to="`/posts/${adjacent.prev.id}`"
              >
                <span class="post-article-nav-label">上一篇</span>
                <span class="post-article-nav-title">{{ adjacent.prev.title }}</span>
              </RouterLink>
              <span v-else class="post-article-nav-placeholder" />

              <RouterLink
                v-if="adjacent.next"
                class="post-article-nav-link post-article-nav-link--next"
                :to="`/posts/${adjacent.next.id}`"
              >
                <span class="post-article-nav-label">下一篇</span>
                <span class="post-article-nav-title">{{ adjacent.next.title }}</span>
              </RouterLink>
              <span v-else class="post-article-nav-placeholder" />
              </nav>
            </div>
          </article>
        </main>

        <aside class="posts-layout-side posts-layout-side--right">
          <PostOutline :outline="outline" />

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
