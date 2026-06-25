/** 对列表分页切片 */
export function paginateItems(items, page, pageSize) {
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * pageSize

  return {
    items: items.slice(start, start + pageSize),
    total,
    totalPages,
    page: safePage,
  }
}

/** 生成分页页码（含省略号占位 null） */
export function getVisiblePages(current, total, siblingCount = 1) {
  if (total <= 1) return total ? [1] : []

  const pages = new Set([1, total, current])

  for (let i = 1; i <= siblingCount; i += 1) {
    pages.add(current - i)
    pages.add(current + i)
  }

  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const result = []

  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push(null)
    }
    result.push(sorted[i])
  }

  return result
}
