/** 将生活记录按月份分组（新 → 旧） */
export function groupLifeRecordsByMonth(records = []) {
  const sorted = [...records].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  )

  const groups = new Map()

  for (const record of sorted) {
    const key = record.date.slice(0, 7)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(record)
  }

  return [...groups.entries()].map(([key, items]) => ({
    key,
    label: formatMonthLabel(key),
    records: items,
  }))
}

function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number)
  return `${year}年${month}月`
}

/** 组内条目显示日期的短格式 */
export function formatLifeRecordDay(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`)
  return `${date.getDate()}日`
}

export function formatLifeRecordFullDate(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`)
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
}
