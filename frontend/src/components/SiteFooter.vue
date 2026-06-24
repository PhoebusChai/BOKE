<script setup>
import { computed } from 'vue'
import { Rss } from 'lucide-vue-next'
import logoUrl from '../assets/image/logo.jpg'
import { siteFooter } from '../data/siteFooter'
import { formatSiteAge, siteStatsConfig } from '../data/siteStats'

const currentYear = new Date().getFullYear()
const siteAge = computed(() => formatSiteAge(siteStatsConfig.launchDate))
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-shell">
      <div class="site-footer-inner">
        <div class="site-footer-brand">
          <RouterLink class="site-footer-logo-link" to="/">
            <img class="site-footer-logo" :src="logoUrl" :alt="siteFooter.siteName" />
          </RouterLink>
          <div class="site-footer-brand-text">
            <RouterLink class="site-footer-title" to="/">
              {{ siteFooter.siteName }}
            </RouterLink>
            <p class="site-footer-motto">{{ siteFooter.motto }}</p>
          </div>
        </div>

        <nav class="site-footer-nav" aria-label="页脚导航">
          <RouterLink
            v-for="item in siteFooter.links"
            :key="item.to"
            class="site-footer-link"
            :to="item.to"
          >
            {{ item.label }}
          </RouterLink>
          <template v-for="item in siteFooter.extras" :key="item.label">
            <a
              v-if="item.external"
              class="site-footer-link"
              :href="item.to"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Rss v-if="item.label === 'RSS'" :size="13" :stroke-width="2" />
              {{ item.label }}
            </a>
            <RouterLink v-else class="site-footer-link" :to="item.to">
              {{ item.label }}
            </RouterLink>
          </template>
        </nav>
      </div>

      <div class="site-footer-bottom">
        <p class="site-footer-copyright">
          © {{ currentYear }} {{ siteFooter.author }}
        </p>
        <p class="site-footer-meta">已运行 {{ siteAge }}</p>
      </div>
    </div>
  </footer>
</template>
