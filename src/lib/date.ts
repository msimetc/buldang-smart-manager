const weekdayLabels = ['일', '월', '화', '수', '목', '금', '토']

export function toIsoDate(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function todayIso() {
  return toIsoDate(new Date())
}

export function weekdayKo(date: Date) {
  return weekdayLabels[date.getDay()]
}

export function formatFullDateKo(date: Date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${weekdayKo(date)}요일`
}

export function formatShortDateKo(isoDate: string) {
  const date = new Date(`${isoDate}T00:00:00`)
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${weekdayKo(date)})`
}

/** 월요일을 시작으로 하는 이번 주 7일의 ISO 날짜 배열 */
export function currentWeekDates(reference: Date = new Date()) {
  const day = reference.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  const monday = new Date(reference)
  monday.setDate(reference.getDate() + mondayOffset)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)
    return toIsoDate(date)
  })
}

export function nowLabel() {
  return new Intl.DateTimeFormat('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
}

export function nowHHMM() {
  const date = new Date()
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

export function addDaysIso(isoDate: string, amount: number) {
  const date = new Date(`${isoDate}T00:00:00`)
  date.setDate(date.getDate() + amount)
  return toIsoDate(date)
}
