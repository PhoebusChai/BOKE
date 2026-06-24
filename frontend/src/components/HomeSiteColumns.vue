<script setup>
import { computed } from 'vue'
import { Plus } from 'lucide-vue-next'
import EmailSubscribe from './EmailSubscribe.vue'
import { friendLinkApply, friendLinks } from '../data/siteColumns'
import { posts } from '../data/posts'
import { collectPostTags } from '../utils/postTags'

const tags = computed(() => collectPostTags(posts))
</script>

<template>
  <section class="home-site-columns" aria-label="站点信息">
    <div class="home-site-column home-site-column--links">
      <header class="home-site-column-header home-site-column-header--row">
        <div>
          <p class="eyebrow">Links</p>
          <h3>友链</h3>
        </div>
        <RouterLink class="friend-link-apply" :to="friendLinkApply.to">
          {{ friendLinkApply.label }}
          <Plus :size="14" :stroke-width="2" />
        </RouterLink>
      </header>

      <ul class="friend-link-cloud">
        <li v-for="link in friendLinks" :key="link.url">
          <a
            class="friend-link-chip"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              v-if="link.logo"
              class="friend-link-logo"
              :src="link.logo"
              :alt="link.name"
              loading="lazy"
            />
            <span v-else class="friend-link-logo friend-link-logo--fallback" aria-hidden="true">
              {{ link.name.slice(0, 1) }}
            </span>
            <span class="friend-link-text">
              <span class="friend-link-name">{{ link.name }}</span>
              <span class="friend-link-sep">·</span>
              <span class="friend-link-desc">{{ link.desc }}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>

    <div class="home-site-column">
      <header class="home-site-column-header">
        <p class="eyebrow">Tags</p>
        <h3>标签</h3>
      </header>
      <ul v-if="tags.length" class="home-tag-cloud">
        <li v-for="tag in tags" :key="tag.name">
          <RouterLink class="home-tag-cloud-item" to="/posts">
            <span class="post-tag-hash" aria-hidden="true">#</span>
            {{ tag.name }}
            <span class="home-tag-count">{{ tag.count }}</span>
          </RouterLink>
        </li>
      </ul>
      <p v-else class="home-site-empty">暂无标签</p>
    </div>

    <div class="home-site-column">
      <header class="home-site-column-header">
        <p class="eyebrow">Subscribe</p>
        <h3>订阅</h3>
      </header>
      <EmailSubscribe />
    </div>
  </section>
</template>
