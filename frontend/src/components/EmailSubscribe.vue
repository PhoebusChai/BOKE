<script setup>
import { ref } from 'vue'
import { Rss } from 'lucide-vue-next'

const email = ref('')
const error = ref('')
const success = ref(false)

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function handleSubscribe() {
  error.value = ''
  success.value = false

  const value = email.value.trim()
  if (!value) {
    error.value = '请输入邮箱地址'
    return
  }

  if (!isValidEmail(value)) {
    error.value = '请输入有效的邮箱格式'
    return
  }

  success.value = true
  email.value = ''
}
</script>

<template>
  <div class="email-subscribe">
    <p class="email-subscribe-desc">输入邮箱，订阅本站更新通知。</p>

    <form class="email-subscribe-form" @submit.prevent="handleSubscribe">
      <label class="visually-hidden" for="subscribe-email">邮箱</label>
      <input
        id="subscribe-email"
        v-model="email"
        class="email-subscribe-input"
        type="email"
        name="email"
        autocomplete="email"
        placeholder="your@email.com"
        :aria-invalid="error ? 'true' : 'false'"
        :aria-describedby="error ? 'subscribe-error' : success ? 'subscribe-success' : undefined"
        @input="error = ''"
      />

      <p v-if="error" id="subscribe-error" class="email-subscribe-message email-subscribe-message--error">
        {{ error }}
      </p>

      <p
        v-if="success"
        id="subscribe-success"
        class="email-subscribe-message email-subscribe-message--success"
        role="status"
      >
        订阅成功，感谢关注！
      </p>

      <button class="email-subscribe-button" type="submit">确认订阅</button>
    </form>

    <a class="email-subscribe-rss" href="/rss" target="_blank" rel="noopener noreferrer">
      <Rss :size="15" :stroke-width="2" />
      RSS 订阅
    </a>
  </div>
</template>
