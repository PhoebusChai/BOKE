<script setup>
import { reactive, ref } from 'vue'
import { Send } from 'lucide-vue-next'
import {
  friendLinkRequirements,
  friendLinkSiteInfo,
  friendLinks,
} from '../data/siteColumns'

const form = reactive({
  name: '',
  url: '',
  logo: '',
  desc: '',
  email: '',
  message: '',
})

const error = ref('')
const success = ref(false)

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function isValidUrl(value) {
  try {
    const url = new URL(value.trim())
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function validate() {
  if (!form.name.trim()) return '请输入站点名称'
  if (!form.url.trim()) return '请输入站点地址'
  if (!isValidUrl(form.url)) return '请输入有效的站点地址（http/https）'
  if (form.logo.trim() && !isValidUrl(form.logo)) return 'Logo 地址格式不正确'
  if (!form.desc.trim()) return '请输入站点简介'
  if (!form.email.trim()) return '请输入联系邮箱'
  if (!isValidEmail(form.email)) return '请输入有效的邮箱格式'
  return ''
}

function handleSubmit() {
  error.value = ''
  success.value = false

  const message = validate()
  if (message) {
    error.value = message
    return
  }

  success.value = true
  form.name = ''
  form.url = ''
  form.logo = ''
  form.desc = ''
  form.email = ''
  form.message = ''
}

function copySiteInfo() {
  const text = `${friendLinkSiteInfo.name}\n${friendLinkSiteInfo.url}\n${friendLinkSiteInfo.desc}`
  navigator.clipboard?.writeText(text)
}
</script>

<template>
  <section id="friend-link" class="about-section friend-link-apply-section">
    <header class="home-site-column-header">
      <p class="eyebrow">Friend Links</p>
      <h3>友链申请</h3>
    </header>

    <p class="friend-link-apply-desc">
      欢迎交换友链。请先阅读申请须知，添加本站链接后填写表单提交，我会尽快回复。
    </p>

    <div class="friend-link-apply-grid">
      <div class="friend-link-apply-panel">
        <h4 class="friend-link-apply-panel-title">申请须知</h4>
        <ul class="about-highlights friend-link-apply-rules">
          <li v-for="item in friendLinkRequirements" :key="item">{{ item }}</li>
        </ul>

        <h4 class="friend-link-apply-panel-title">本站信息</h4>
        <div class="friend-link-site-info">
          <p><span>名称</span>{{ friendLinkSiteInfo.name }}</p>
          <p><span>地址</span><a :href="friendLinkSiteInfo.url" target="_blank" rel="noopener noreferrer">{{ friendLinkSiteInfo.url }}</a></p>
          <p><span>简介</span>{{ friendLinkSiteInfo.desc }}</p>
        </div>
        <button type="button" class="friend-link-copy-btn" @click="copySiteInfo">复制本站信息</button>
      </div>

      <form class="friend-link-apply-form" @submit.prevent="handleSubmit">
        <div class="friend-link-apply-fields">
          <label class="friend-link-field">
            <span class="friend-link-field-label">站点名称 <em>*</em></span>
            <input
              v-model="form.name"
              class="email-subscribe-input"
              type="text"
              name="name"
              autocomplete="organization"
              placeholder="你的博客名称"
              @input="error = ''"
            />
          </label>

          <label class="friend-link-field">
            <span class="friend-link-field-label">站点地址 <em>*</em></span>
            <input
              v-model="form.url"
              class="email-subscribe-input"
              type="url"
              name="url"
              autocomplete="url"
              placeholder="https://example.com"
              @input="error = ''"
            />
          </label>

          <label class="friend-link-field">
            <span class="friend-link-field-label">Logo 地址</span>
            <input
              v-model="form.logo"
              class="email-subscribe-input"
              type="url"
              name="logo"
              placeholder="https://example.com/logo.png（可选）"
              @input="error = ''"
            />
          </label>

          <label class="friend-link-field">
            <span class="friend-link-field-label">站点简介 <em>*</em></span>
            <input
              v-model="form.desc"
              class="email-subscribe-input"
              type="text"
              name="desc"
              placeholder="一句话介绍你的站点"
              @input="error = ''"
            />
          </label>

          <label class="friend-link-field">
            <span class="friend-link-field-label">联系邮箱 <em>*</em></span>
            <input
              v-model="form.email"
              class="email-subscribe-input"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="your@email.com"
              @input="error = ''"
            />
          </label>

          <label class="friend-link-field friend-link-field--full">
            <span class="friend-link-field-label">留言</span>
            <textarea
              v-model="form.message"
              class="friend-link-textarea"
              name="message"
              rows="3"
              placeholder="补充说明（可选）"
            />
          </label>
        </div>

        <p v-if="error" class="email-subscribe-message email-subscribe-message--error">{{ error }}</p>
        <p v-if="success" class="email-subscribe-message email-subscribe-message--success" role="status">
          申请已提交，感谢关注！我会通过邮箱与你联系。
        </p>

        <button class="email-subscribe-button friend-link-submit" type="submit">
          <Send :size="16" :stroke-width="2" />
          提交申请
        </button>
      </form>
    </div>

    <div class="friend-link-apply-existing">
      <h4 class="friend-link-apply-panel-title">现有友链</h4>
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
  </section>
</template>
