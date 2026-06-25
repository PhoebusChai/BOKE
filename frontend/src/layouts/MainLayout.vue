<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Home, BookOpen, Camera, Info, Menu, X, Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme'
import CharacterScrollbar from '../components/CharacterScrollbar.vue'
import SiteFooter from '../components/SiteFooter.vue'
import logoUrl from '../assets/image/logo.jpg'

const route = useRoute()
const mobileNavOpen = ref(false)
const headerScrolled = ref(false)
const { theme, toggleTheme } = useTheme()

const navItems = [
  { name: 'home', label: '首页', to: '/', icon: Home },
  { name: 'posts', label: '文章', to: '/posts', icon: BookOpen },
  { name: 'life', label: '生活', to: '/life', icon: Camera },
  { name: 'about', label: '关于', to: '/about', icon: Info },
]

function updateHeaderScroll() {
  headerScrolled.value = window.scrollY > 10
}

function isActive(name) {
  if (name === 'posts') {
    return route.name === 'posts' || route.name === 'post-detail'
  }
  return route.name === name
}

function closeMobileNav() {
  mobileNavOpen.value = false
}

onMounted(() => {
  updateHeaderScroll()
  window.addEventListener('scroll', updateHeaderScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateHeaderScroll)
})

watch(
  () => route.fullPath,
  () => {
    requestAnimationFrame(updateHeaderScroll)
  },
)
</script>

<template>
  <div class="layout">
    <header
      class="header"
      :class="{ 'header-scrolled': headerScrolled || mobileNavOpen }"
    >
      <div class="header-left">
        <RouterLink class="brand" to="/" @click="closeMobileNav">
          <img class="brand-logo" :src="logoUrl" alt="落叶无痕的博客" />
          <span class="brand-text">落叶无痕的博客</span>
        </RouterLink>
      </div>

      <nav class="header-center nav-tabs" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          class="nav-tab"
          :class="{ active: isActive(item.name) }"
        >
          <component :is="item.icon" :size="16" :stroke-width="2" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="header-right">
        <button
          class="theme-toggle"
          type="button"
          :class="{ 'is-dark': theme === 'dark' }"
          :aria-label="theme === 'light' ? '切换为深色模式' : '切换为浅色模式'"
          @click="toggleTheme"
        >
          <span class="theme-toggle-thumb" aria-hidden="true" />
          <span class="theme-toggle-icon" :class="{ active: theme === 'light' }">
            <Sun :size="16" :stroke-width="2" />
          </span>
          <span class="theme-toggle-icon" :class="{ active: theme === 'dark' }">
            <Moon :size="16" :stroke-width="2" />
          </span>
        </button>

        <button
          class="nav-toggle"
          type="button"
          :aria-expanded="mobileNavOpen"
          aria-label="切换导航菜单"
          @click="mobileNavOpen = !mobileNavOpen"
        >
          <X v-if="mobileNavOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>
    </header>

    <nav
      class="nav-mobile"
      :class="{ open: mobileNavOpen }"
      aria-label="移动端导航"
    >
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="nav-tab"
        :class="{ active: isActive(item.name) }"
        @click="closeMobileNav"
      >
        <component :is="item.icon" :size="16" :stroke-width="2" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <main class="main">
      <RouterView />
    </main>

    <SiteFooter />

    <CharacterScrollbar />
  </div>
</template>
