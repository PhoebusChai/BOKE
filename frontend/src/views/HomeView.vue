<script setup>
import { ArrowRight, ChevronDown } from 'lucide-vue-next'
import heroImage from '../assets/image/hero.jpg'
import PostList from '../components/PostList.vue'
import HomeProfileSidebar from '../components/HomeProfileSidebar.vue'
import ContributionHeatmap from '../components/ContributionHeatmap.vue'
import LifeRecords from '../components/LifeRecords.vue'
import HomeSiteColumns from '../components/HomeSiteColumns.vue'
import { posts } from '../data/posts'

const latestPosts = posts.slice(0, 3)
</script>

<template>
  <div class="home">
    <section class="home-hero">
      <img class="home-hero-bg" :src="heroImage" alt="" />
      <div class="home-hero-content">
        <p class="home-hero-eyebrow">Welcome</p>
        <h1 class="home-hero-title">
          <span class="home-hero-title-accent">落叶无痕</span>的博客
        </h1>
        <p class="home-hero-desc">于生活片段中拾光 · 于技术思考里留痕</p>
        <div class="hero-actions">
          <RouterLink class="button solid" to="/posts">
            开始阅读
            <ArrowRight :size="18" />
          </RouterLink>
          <RouterLink class="button ghost" to="/about">关于我</RouterLink>
        </div>
      </div>
      <span class="home-hero-scroll" aria-hidden="true">
        <ChevronDown :size="22" />
      </span>
    </section>

    <section class="page home-body">
      <div class="home-asymmetric">
        <div class="home-sidebar">
          <HomeProfileSidebar />
          <ContributionHeatmap />
        </div>

        <div class="home-latest">
          <header class="home-latest-header">
            <div>
              <p class="eyebrow">Latest Posts</p>
              <h2>最新文章</h2>
            </div>
            <RouterLink class="home-latest-more" to="/posts">
              查看全部
              <ArrowRight :size="16" />
            </RouterLink>
          </header>

          <PostList :posts="latestPosts" variant="featured" />
        </div>
      </div>

      <LifeRecords :limit="3" show-more-link />

      <HomeSiteColumns />
    </section>
  </div>
</template>
