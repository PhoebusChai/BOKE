/** 按关键词、标签筛选并排序文章列表 */
export function filterPosts(posts, { keyword = '', tag = '', sort = 'latest' } = {}) {
  let result = [...posts]

  const query = keyword.trim().toLowerCase()
  if (query) {
    result = result.filter((post) => {
      const inTitle = post.title?.toLowerCase().includes(query)
      const inExcerpt = post.excerpt?.toLowerCase().includes(query)
      const inTags = (post.tags ?? []).some((t) => t.toLowerCase().includes(query))
      return inTitle || inExcerpt || inTags
    })
  }

  if (tag) {
    result = result.filter((post) => (post.tags ?? []).includes(tag))
  }

  if (sort === 'views') {
    result.sort((a, b) => b.views - a.views || b.likes - a.likes)
  } else {
    result.sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  return result
}
