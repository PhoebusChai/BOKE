<script setup>
import {
  Cake,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Rss,
  User,
} from 'lucide-vue-next'
import logoUrl from '../assets/image/logo.jpg'
import TypewriterText from './TypewriterText.vue'
import SiteStats from './SiteStats.vue'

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
</template>
