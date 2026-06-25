<script setup>
import { computed, reactive, ref } from 'vue'
import { ArrowLeft, MessageSquare, Reply } from 'lucide-vue-next'
import { usePostComments } from '../composables/usePostComments'

const props = defineProps({
  postId: {
    type: Number,
    required: true,
  },
})

const postIdRef = computed(() => props.postId)
const { comments, addComment, addReply, isValidEmail } = usePostComments(postIdRef)

const replyingTo = ref(null)
const formError = ref('')

const mainForm = reactive({
  nickname: '',
  email: '',
  content: '',
})

const replyForm = reactive({
  nickname: '',
  email: '',
  content: '',
})

function resetReplyForm() {
  replyForm.nickname = ''
  replyForm.email = ''
  replyForm.content = ''
}

function validateForm(form) {
  if (!form.nickname.trim()) return '请输入昵称'
  if (!form.email.trim()) return '请输入邮箱'
  if (!isValidEmail(form.email)) return '请输入有效的邮箱格式'
  if (!form.content.trim()) return '请输入评论内容'
  return ''
}

function handleSubmit() {
  formError.value = validateForm(mainForm)
  if (formError.value) return

  addComment({ ...mainForm })
  mainForm.nickname = ''
  mainForm.email = ''
  mainForm.content = ''
  formError.value = ''
}

function startReply(commentId) {
  replyingTo.value = commentId
  resetReplyForm()
  formError.value = ''
}

function cancelReply() {
  replyingTo.value = null
  resetReplyForm()
  formError.value = ''
}

function handleReply(commentId) {
  formError.value = validateForm(replyForm)
  if (formError.value) return

  addReply(commentId, { ...replyForm })
  cancelReply()
}

function formatDate(value) {
  return new Date(value).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <section class="post-comments posts-side-section">
    <header class="home-site-column-header">
      <p class="eyebrow">Comments</p>
      <h3>评论区</h3>
    </header>

    <form v-if="!replyingTo" class="post-comment-form" @submit.prevent="handleSubmit">
      <input
        v-model="mainForm.nickname"
        class="email-subscribe-input"
        type="text"
        placeholder="昵称"
        autocomplete="name"
      />
      <input
        v-model="mainForm.email"
        class="email-subscribe-input"
        type="email"
        placeholder="邮箱"
        autocomplete="email"
      />
      <textarea
        v-model="mainForm.content"
        class="email-subscribe-input post-comment-textarea"
        rows="3"
        placeholder="写下你的评论…"
      />
      <p v-if="formError" class="email-subscribe-message email-subscribe-message--error">
        {{ formError }}
      </p>
      <button class="email-subscribe-button" type="submit">发表评论</button>
    </form>

    <ul v-if="comments.length" class="post-comment-list">
      <li v-for="comment in comments" :key="comment.id" class="post-comment-item">
        <div class="post-comment-head">
          <span class="post-comment-author">{{ comment.nickname }}</span>
          <time class="post-comment-time" :datetime="comment.createdAt">
            {{ formatDate(comment.createdAt) }}
          </time>
        </div>
        <p class="post-comment-body">{{ comment.content }}</p>

        <button
          v-if="replyingTo !== comment.id"
          type="button"
          class="post-comment-reply-btn"
          @click="startReply(comment.id)"
        >
          <Reply :size="14" :stroke-width="2" />
          回复
        </button>

        <div
          v-if="replyingTo === comment.id"
          class="post-comment-reply-panel"
        >
          <button
            type="button"
            class="post-comment-reply-back"
            @click="cancelReply"
          >
            <ArrowLeft :size="15" :stroke-width="2" />
            回复
          </button>

          <form class="post-comment-reply-form" @submit.prevent="handleReply(comment.id)">
            <input
              v-model="replyForm.nickname"
              class="email-subscribe-input"
              type="text"
              placeholder="昵称"
              autocomplete="name"
            />
            <input
              v-model="replyForm.email"
              class="email-subscribe-input"
              type="email"
              placeholder="邮箱"
              autocomplete="email"
            />
            <textarea
              v-model="replyForm.content"
              class="email-subscribe-input post-comment-textarea post-comment-textarea--reply"
              rows="3"
              placeholder="写下回复…"
            />
            <p
              v-if="formError"
              class="email-subscribe-message email-subscribe-message--error"
            >
              {{ formError }}
            </p>
            <div class="post-comment-reply-actions">
              <button class="email-subscribe-button" type="submit">提交回复</button>
              <button type="button" class="post-comment-cancel" @click="cancelReply">
                取消
              </button>
            </div>
          </form>
        </div>

        <ul v-if="comment.replies.length" class="post-comment-replies">
          <li v-for="reply in comment.replies" :key="reply.id" class="post-comment-reply">
            <div class="post-comment-head">
              <span class="post-comment-author">{{ reply.nickname }}</span>
              <time class="post-comment-time" :datetime="reply.createdAt">
                {{ formatDate(reply.createdAt) }}
              </time>
            </div>
            <p class="post-comment-body">{{ reply.content }}</p>
          </li>
        </ul>
      </li>
    </ul>

    <p v-else class="home-site-empty post-comment-empty">
      <MessageSquare :size="16" :stroke-width="2" />
      暂无评论，来抢沙发吧
    </p>
  </section>
</template>
