export function historyGroup(timestamp) {
  const date = new Date(timestamp)
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.round((startOfToday - start) / 86400000)

  if (diffDays <= 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  return 'Previous'
}

export function sameSet(left, right) {
  if (left.length !== right.length) return false
  const values = new Set(left)
  return right.every((item) => values.has(item))
}
