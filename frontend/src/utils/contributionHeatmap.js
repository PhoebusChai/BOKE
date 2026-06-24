function formatDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getContributionLevel(count) {
  if (count <= 0) return 0
  if (count === 1) return 1
  if (count <= 3) return 2
  if (count <= 5) return 3
  return 4
}

export function buildHeatmapWeeks(weekCount, activityByDate = {}) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // 最后一列为本周（周日→周六），today 落在对应星期行
  const currentWeekSunday = new Date(today)
  currentWeekSunday.setDate(currentWeekSunday.getDate() - currentWeekSunday.getDay())

  const start = new Date(currentWeekSunday)
  start.setDate(start.getDate() - (weekCount - 1) * 7)

  const weeks = []
  const cursor = new Date(start)

  for (let w = 0; w < weekCount; w += 1) {
    const week = []

    for (let d = 0; d < 7; d += 1) {
      const dateKey = formatDate(cursor)
      const isFuture = cursor > today
      const count = isFuture ? 0 : activityByDate[dateKey] || 0

      week.push({
        date: dateKey,
        count,
        level: isFuture ? -1 : getContributionLevel(count),
        future: isFuture,
        empty: isFuture,
      })

      cursor.setDate(cursor.getDate() + 1)
    }

    weeks.push(week)
  }

  return weeks
}

const MONTH_NAMES = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']

/** 与 weeks 等长的月份标签；空间不足时不显示，避免被裁切 */
export function buildMonthLabels(weeks, { minGapWeeks = 3, minTailWeeks = 2 } = {}) {
  const labels = new Array(weeks.length).fill('')

  const candidates = []

  weeks.forEach((week, index) => {
    const monthStart = week.find((day) => {
      if (day.future) return false
      return new Date(`${day.date}T00:00:00`).getDate() === 1
    })

    if (monthStart) {
      const month = new Date(`${monthStart.date}T00:00:00`).getMonth()
      candidates.push({ index, label: MONTH_NAMES[month] })
    }
  })

  const firstVisibleIndex = weeks.findIndex((week) =>
    week.some((day) => !day.future),
  )

  if (
    firstVisibleIndex >= 0 &&
    !candidates.some((item) => item.index === firstVisibleIndex)
  ) {
    const refDay = weeks[firstVisibleIndex].find((day) => !day.future)
    const month = new Date(`${refDay.date}T00:00:00`).getMonth()
    candidates.unshift({ index: firstVisibleIndex, label: MONTH_NAMES[month] })
    candidates.sort((a, b) => a.index - b.index)
  }

  let lastShown = -minGapWeeks

  for (const { index, label } of candidates) {
    if (index - lastShown < minGapWeeks) continue
    if (weeks.length - index < minTailWeeks) continue
    labels[index] = label
    lastShown = index
  }

  return labels
}

export function getTotalContributions(weeks) {
  return weeks.reduce(
    (sum, week) => sum + week.reduce((daySum, day) => daySum + day.count, 0),
    0,
  )
}

/** 从文章 date 字段汇总发布次数，渲染时与日历格对齐 */
export function buildActivityMapFromPosts(posts = []) {
  const map = {}

  for (const post of posts) {
    if (!post?.date) continue
    map[post.date] = (map[post.date] || 0) + 1
  }

  return map
}
