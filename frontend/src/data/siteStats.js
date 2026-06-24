/** 网站统计配置，后续可对接 API */
export const siteStatsConfig = {
  launchDate: '2024-03-15',
  totalVisits: 12856,
  todayVisits: 42,
}

export function formatSiteAge(launchDate) {
  const start = new Date(`${launchDate}T00:00:00`)
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  const diffDays = Math.max(
    0,
    Math.floor((now - start) / (1000 * 60 * 60 * 24)),
  )

  if (diffDays >= 365) {
    const years = Math.floor(diffDays / 365)
    const days = diffDays % 365
    return days > 0 ? `${years} 年 ${days} 天` : `${years} 年`
  }

  return `${diffDays} 天`
}

export function buildSiteStats({ postCount }, config = siteStatsConfig) {
  return [
    { label: '总访问量', value: config.totalVisits },
    { label: '今日访问', value: config.todayVisits },
    { label: '运行时长', value: formatSiteAge(config.launchDate) },
    { label: '文章', value: postCount },
  ]
}
