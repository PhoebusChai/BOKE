<script setup>
import {
  ArrowRight,
  Cake,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Rss,
  User,
} from 'lucide-vue-next'
import heroImage from '../assets/image/hero.jpg'
import logoUrl from '../assets/image/logo.jpg'
import TypewriterText from '../components/TypewriterText.vue'
import SiteStats from '../components/SiteStats.vue'
import PostList from '../components/PostList.vue'
import ContributionHeatmap from '../components/ContributionHeatmap.vue'
import LifeRecords from '../components/LifeRecords.vue'
import HomeSiteColumns from '../components/HomeSiteColumns.vue'
import { posts } from '../data/posts'

const latestPosts = posts.slice(0, 4)

const profile = {
  name: '落叶无痕',
  role: '前端开发者 · 博客作者',
  info: [
    { icon: Cake, label: '年龄', value: '22 岁' },
    { icon: User, label: '性别', value: '男' },
    { icon: MapPin, label: '所在地', value: '中国 · 浙江' },
  ],
  socials: [
    { icon: Github, label: 'GitHub', href: 'https://github.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: Mail, label: 'Email', href: 'mailto:hello@example.com' },
    { icon: Rss, label: 'RSS', href: '/rss' },
  ],
  thought: {
    mottos: [
      '落叶无痕，落笔有痕。',
      '于生活片段中拾光。',
      '写代码，也写生活。',
    ],
  },
}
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
          <aside class="home-profile">
            <div class="home-profile-main">
              <img class="home-profile-avatar" :src="logoUrl" alt="落叶无痕" />
              <h2 class="home-profile-name">{{ profile.name }}</h2>
              <p class="home-profile-role">{{ profile.role }}</p>

              <ul class="home-profile-info">
                <li v-for="item in profile.info" :key="item.label">
                  <component :is="item.icon" :size="15" :stroke-width="2" />
                  <span>{{ item.value }}</span>
                </li>
              </ul>

              <div class="home-profile-socials">
                <a
                  v-for="item in profile.socials"
                  :key="item.label"
                  class="home-profile-social"
                  :href="item.href"
                  :aria-label="item.label"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <component :is="item.icon" :size="17" :stroke-width="2" />
                </a>
              </div>
            </div>

            <div class="home-profile-thought">
              <p class="home-profile-motto">
                <TypewriterText :texts="profile.thought.mottos" />
              </p>
              <SiteStats />
            </div>
          </aside>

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
