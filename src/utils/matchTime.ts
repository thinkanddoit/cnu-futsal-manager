export function isMatchInPast(dateStr: string, timeStr: string): boolean {
  const [year, month, day] = dateStr.split('-').map(Number)
  const [hour, minute] = timeStr.split(':').map(Number)
  const matchDate = new Date(year, month - 1, day, hour, minute)
  return matchDate <= new Date()
}

export function getMatchEndTime(date: Date, time: string, durationHours = 2): Date {
  const start = new Date(date)
  if (time) {
    const [hour, minute] = time.split(':').map(Number)
    start.setHours(hour, minute, 0, 0)
  }
  return new Date(start.getTime() + durationHours * 60 * 60 * 1000)
}
