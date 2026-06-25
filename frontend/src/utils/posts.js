import { posts } from '../data/posts'

export function getPostById(id) {
  const numericId = Number(id)
  if (!Number.isFinite(numericId)) return null
  return posts.find((post) => post.id === numericId) ?? null
}

export function getAdjacentPosts(id) {
  const numericId = Number(id)
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  )
  const index = sorted.findIndex((post) => post.id === numericId)
  if (index < 0) return { prev: null, next: null }

  return {
    prev: sorted[index + 1] ?? null,
    next: sorted[index - 1] ?? null,
  }
}
