import { currentWeekDates } from '../lib/date'

export type AppUser = {
  id: string
  name: string
  role: 'owner' | 'manager' | 'staff'
  title: string
  password: string
  status: 'active' | 'resigned'
  startedAt: string
  resignedAt?: string
  hourlyWage: number
  color: string
}

export type Shift = {
  id: number
  employeeId: string
  date: string
  start: string
  end: string
  position: string
}

export type Handover = {
  id: number
  level: '긴급' | '확인' | '일반'
  title: string
  detail: string
  author: string
  time: string
  read: boolean
}

export type ChecklistItem = {
  id: number
  group: '오픈' | '마감'
  label: string
  done: boolean
  createdAt?: string
}

export type ChatMessage = {
  id: number
  room: '전체 매장' | '단체 주문' | '오픈·마감'
  author: string
  role: string
  text: string
  time: string
  mine?: boolean
  notice?: boolean
}

export type AttendanceLog = {
  id: number
  name: string
  schedule: string
  fingerprint: string
  qr: string
  status: string
  type: 'working' | 'late' | 'upcoming'
}

export type LoginEvent = {
  id: number
  userId: string
  name: string
  role: string
  loggedAt: string
}

export type SalesEntry = {
  id: number
  date: string
  amount: number
  memo?: string
}

export type InventoryItem = {
  id: number
  name: string
  qty: number
  minQty: number
  unit: string
}

export type ReorderRequest = {
  id: number
  itemId: number
  itemName: string
  requestedAt: string
  status: '대기' | '완료'
}

export type GroupOrder = {
  id: number
  customer: string
  itemsSummary: string
  quantity: number
  pickupTime: string
  status: '준비중' | '완료'
}

export const userSeed: AppUser[] = [
  { id: 'owner', name: '사장님', role: 'owner', title: '관리자', password: '0000', status: 'active', startedAt: '2026-07-01', hourlyWage: 0, color: '#8f2d1e' },
  { id: 'manager-1', name: '김지윤', role: 'manager', title: '책임 근무자', password: '1111', status: 'active', startedAt: '2026-07-01', hourlyWage: 10500, color: '#F7C873' },
  { id: 'staff-1', name: '박서준', role: 'staff', title: '알바', password: '2222', status: 'active', startedAt: '2026-07-03', hourlyWage: 10320, color: '#A7D7C5' },
  { id: 'staff-2', name: '이하은', role: 'staff', title: '알바', password: '0000', status: 'active', startedAt: '2026-07-05', hourlyWage: 10320, color: '#B8C6F2' },
  { id: 'staff-3', name: '최민재', role: 'staff', title: '알바', password: '0000', status: 'active', startedAt: '2026-07-05', hourlyWage: 10500, color: '#F4B6C2' },
  { id: 'staff-4', name: '정유나', role: 'staff', title: '알바', password: '0000', status: 'active', startedAt: '2026-07-10', hourlyWage: 10320, color: '#CDB4DB' },
  { id: 'staff-5', name: '한도윤', role: 'staff', title: '알바', password: '0000', status: 'active', startedAt: '2026-07-10', hourlyWage: 10320, color: '#FFD6A5' },
]

const weekDates = currentWeekDates()

export const shiftSeed: Shift[] = [
  { id: 1, employeeId: 'manager-1', date: weekDates[1], start: '09:30', end: '17:00', position: '오픈/주방' },
  { id: 2, employeeId: 'staff-1', date: weekDates[1], start: '10:30', end: '15:00', position: '카운터' },
  { id: 3, employeeId: 'staff-2', date: weekDates[1], start: '11:00', end: '18:00', position: '주방' },
  { id: 4, employeeId: 'staff-3', date: weekDates[1], start: '17:00', end: '23:00', position: '마감/주방' },
  { id: 5, employeeId: 'staff-4', date: weekDates[1], start: '17:30', end: '22:30', position: '카운터' },
  { id: 6, employeeId: 'staff-1', date: weekDates[2], start: '09:30', end: '16:00', position: '오픈/주방' },
  { id: 7, employeeId: 'staff-2', date: weekDates[2], start: '11:00', end: '17:00', position: '카운터' },
  { id: 8, employeeId: 'staff-5', date: weekDates[2], start: '17:00', end: '23:00', position: '마감/주방' },
  { id: 9, employeeId: 'manager-1', date: weekDates[0], start: '09:30', end: '17:00', position: '오픈/주방' },
  { id: 10, employeeId: 'staff-1', date: weekDates[0], start: '10:30', end: '18:00', position: '카운터' },
]

export const weekDays = ['월', '화', '수', '목', '금', '토', '일']

export const handoverSeed: Handover[] = [
  { id: 1, level: '긴급', title: '감자 재고 부족', detail: '내일 오전 입고 전까지 대형 2박스만 남았습니다.', author: '김지윤', time: '오늘 15:20', read: false },
  { id: 2, level: '확인', title: '키오스크 2번 카드 결제 지연', detail: '삼성페이는 정상 작동 중입니다. 반복되면 업체 연락이 필요합니다.', author: '박서준', time: '어제 22:45', read: false },
  { id: 3, level: '일반', title: '단체 주문 포장 봉투 준비', detail: '화요일 18시 수령, 싸이버거 세트 60개 주문입니다.', author: '이하은', time: '어제 18:10', read: true },
]

export const checklistSeed: ChecklistItem[] = [
  { id: 1, group: '오픈', label: 'POS 및 배달앱 영업 시작 확인', done: true },
  { id: 2, group: '오픈', label: '튀김기 예열 및 오일 상태 확인', done: true },
  { id: 3, group: '오픈', label: '냉장고와 냉동고 온도 기록', done: false },
  { id: 4, group: '마감', label: '주방 기기 세척', done: false },
  { id: 5, group: '마감', label: '재고 부족 항목 등록', done: false },
  { id: 6, group: '마감', label: '전기, 가스, 문단속 확인', done: false },
]

export const chatSeed: ChatMessage[] = [
  { id: 1, room: '전체 매장', author: '사장님', role: '관리자', text: '오늘 18시 단체 주문 준비 상황 공유해주세요.', time: '15:04', mine: true, notice: true },
  { id: 2, room: '전체 매장', author: '김지윤', role: '책임 근무자', text: '포장 봉투랑 음료컵 먼저 세팅해뒀습니다.', time: '15:08' },
  { id: 3, room: '전체 매장', author: '박서준', role: '알바', text: '감자는 대형 2박스 남아서 피크 전에 추가 확인하겠습니다.', time: '15:11' },
]

export const attendanceSeed: AttendanceLog[] = [
  { id: 1, name: '김지윤', schedule: '09:30', fingerprint: '09:28', qr: '-', status: '정상', type: 'working' },
  { id: 2, name: '박서준', schedule: '10:30', fingerprint: '10:37', qr: '-', status: '7분 지각', type: 'late' },
  { id: 3, name: '이하은', schedule: '11:00', fingerprint: '-', qr: '10:55', status: 'QR 보조', type: 'upcoming' },
  { id: 4, name: '최민재', schedule: '17:00', fingerprint: '-', qr: '-', status: '예정', type: 'upcoming' },
]

export const salesEntrySeed: SalesEntry[] = [
  { id: 1, date: weekDates[0], amount: 1820000, memo: '평일 매출' },
  { id: 2, date: weekDates[1], amount: 2130000, memo: '' },
]

export const inventorySeed: InventoryItem[] = [
  { id: 1, name: '감자(냉동)', qty: 8, minQty: 15, unit: '박스' },
  { id: 2, name: '포장 봉투', qty: 40, minQty: 100, unit: '장' },
  { id: 3, name: '패티', qty: 60, minQty: 40, unit: '개' },
  { id: 4, name: '버거번', qty: 80, minQty: 50, unit: '개' },
  { id: 5, name: '콜라 시럽', qty: 3, minQty: 2, unit: '통' },
  { id: 6, name: '치즈 슬라이스', qty: 120, minQty: 60, unit: '장' },
]

export const reorderRequestSeed: ReorderRequest[] = []

export const groupOrderSeed: GroupOrder[] = [
  { id: 1, customer: '불당동 주민센터', itemsSummary: '싸이버거 세트 60개', quantity: 60, pickupTime: `${weekDates[1]} 18:00`, status: '준비중' },
]
