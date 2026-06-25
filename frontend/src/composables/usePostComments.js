import { ref, watch } from 'vue'

function storageKey(postId) {
  return `boke-post-comments-${postId}`
}

function loadComments(postId) {
  try {
    const raw = localStorage.getItem(storageKey(postId))
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveComments(postId, comments) {
  localStorage.setItem(storageKey(postId), JSON.stringify(comments))
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function usePostComments(postId) {
  const comments = ref(loadComments(postId.value))

  watch(postId, (id) => {
    comments.value = loadComments(id)
  })

  function persist() {
    saveComments(postId.value, comments.value)
  }

  function addComment({ nickname, email, content }) {
    const entry = {
      id: createId(),
      nickname: nickname.trim(),
      email: email.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
      replies: [],
    }

    comments.value = [entry, ...comments.value]
    persist()
    return entry
  }

  function addReply(commentId, { nickname, email, content }) {
    const reply = {
      id: createId(),
      nickname: nickname.trim(),
      email: email.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    }

    comments.value = comments.value.map((comment) =>
      comment.id === commentId
        ? { ...comment, replies: [...comment.replies, reply] }
        : comment,
    )
    persist()
    return reply
  }

  return {
    comments,
    addComment,
    addReply,
    isValidEmail,
  }
}
