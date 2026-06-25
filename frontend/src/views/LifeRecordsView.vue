<script setup>
import { computed } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import heroImage from '../assets/image/hero.jpg'
import LifeRecords from '../components/LifeRecords.vue'
import PostHotRanking from '../components/PostHotRanking.vue'
import HomeProfileSidebar from '../components/HomeProfileSidebar.vue'
import EmailSubscribe from '../components/EmailSubscribe.vue'
import { lifeRecords } from '../data/lifeRecords'
import { posts } from '../data/posts'

const stats = computed(() => {
  const locations = new Set(
    lifeRecords.map((record) => record.location).filter(Boolean),
  )

  return {
    total: lifeRecords.length,
    withImages: lifeRecords.filter((record) => record.images?.length).length,
    locations: locations.size,
  }
})
</script>

<template>
  <div class="life-page">
    <section class="home-hero page-hero">
      <img class="home-hero-bg page-hero-bg" :src="heroImage" alt="" />
      <div class="home-hero-content">
        <p class="home-hero-eyebrow">Life</p>
        <h1 class="home-hero-title">
          <span class="home-hero-title-accent">生活</span>记录
        </h1>
        <p class="home-hero-desc">于生活片段中拾光 · 记录日常与路过的风景</p>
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
              <p class="eyebrow">Life Records</p>
              <h2>全部记录</h2>
            </div>
            <span class="posts-count">共 {{ stats.total }} 条</span>
          </header>

          <LifeRecords hide-header group-by-month />
        </main>

        <aside class="posts-layout-side posts-layout-side--right">
          <section class="posts-side-section">
            <header class="home-site-column-header">
              <p class="eyebrow">Overview</p>
              <h3>记录概览</h3>
            </header>
            <ul class="page-side-stats">
              <li class="page-side-stat">
                <span class="page-side-stat-value">{{ stats.total }}</span>
                <span class="page-side-stat-label">生活记录</span>
              </li>
              <li class="page-side-stat">
                <span class="page-side-stat-value">{{ stats.withImages }}</span>
                <span class="page-side-stat-label">含图记录</span>
              </li>
              <li class="page-side-stat">
                <span class="page-side-stat-value">{{ stats.locations }}</span>
                <span class="page-side-stat-label">足迹地点</span>
              </li>
            </ul>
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
