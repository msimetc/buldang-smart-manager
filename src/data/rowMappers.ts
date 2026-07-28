import type {
  AppUser,
  AttendanceLog,
  ChatMessage,
  ChecklistItem,
  GroupOrder,
  Handover,
  InventoryItem,
  LoginEvent,
  ReorderRequest,
  SalesEntry,
  Shift,
} from './mockData'

type Row = Record<string, unknown>

export const employeeRow = {
  toRow: (u: AppUser): Row => ({ id: u.id, name: u.name, title: u.title, role: u.role, password: u.password, status: u.status, started_at: u.startedAt, resigned_at: u.resignedAt ?? null, hourly_wage: u.hourlyWage, color: u.color }),
  fromRow: (row: Row): AppUser => ({ id: String(row.id), name: String(row.name), title: String(row.title), role: row.role as AppUser['role'], password: String(row.password), status: row.status as AppUser['status'], startedAt: String(row.started_at), resignedAt: (row.resigned_at as string | null) ?? undefined, hourlyWage: Number(row.hourly_wage), color: String(row.color) }),
}

export const loginEventRow = {
  toRow: (e: LoginEvent): Row => ({ id: e.id, user_id: e.userId, name: e.name, role: e.role, logged_at: e.loggedAt }),
  fromRow: (row: Row): LoginEvent => ({ id: Number(row.id), userId: String(row.user_id), name: String(row.name), role: String(row.role), loggedAt: String(row.logged_at) }),
}

export const checklistRow = {
  toRow: (item: ChecklistItem): Row => ({ id: item.id, group_name: item.group, label: item.label, done: item.done, created_at_text: item.createdAt ?? null }),
  fromRow: (row: Row): ChecklistItem => ({ id: Number(row.id), group: row.group_name as ChecklistItem['group'], label: String(row.label), done: Boolean(row.done), createdAt: (row.created_at_text as string | null) ?? undefined }),
}

export const attendanceRow = {
  toRow: (log: AttendanceLog): Row => ({ id: log.id, name: log.name, schedule: log.schedule, fingerprint: log.fingerprint, qr: log.qr, status: log.status, type: log.type }),
  fromRow: (row: Row): AttendanceLog => ({ id: Number(row.id), name: String(row.name), schedule: String(row.schedule ?? '-'), fingerprint: String(row.fingerprint ?? '-'), qr: String(row.qr ?? '-'), status: String(row.status), type: row.type as AttendanceLog['type'] }),
}

export const handoverRow = {
  toRow: (item: Handover): Row => ({ id: item.id, level: item.level, title: item.title, detail: item.detail, author: item.author, time: item.time, read: item.read }),
  fromRow: (row: Row): Handover => ({ id: Number(row.id), level: row.level as Handover['level'], title: String(row.title), detail: String(row.detail), author: String(row.author), time: String(row.time), read: Boolean(row.read) }),
}

export const chatRow = {
  toRow: (message: ChatMessage): Row => ({ id: message.id, room: message.room, author: message.author, role: message.role, text: message.text, mine: Boolean(message.mine), notice: Boolean(message.notice), time: message.time }),
  fromRow: (row: Row): ChatMessage => ({ id: Number(row.id), room: row.room as ChatMessage['room'], author: String(row.author), role: String(row.role), text: String(row.text), mine: Boolean(row.mine), notice: Boolean(row.notice), time: String(row.time) }),
}

export const shiftRow = {
  toRow: (shift: Shift): Row => ({ id: shift.id, employee_id: shift.employeeId, shift_date: shift.date, start_time: shift.start, end_time: shift.end, position: shift.position }),
  fromRow: (row: Row): Shift => ({ id: Number(row.id), employeeId: String(row.employee_id), date: String(row.shift_date), start: String(row.start_time), end: String(row.end_time), position: String(row.position) }),
}

export const salesRow = {
  toRow: (entry: SalesEntry): Row => ({ id: entry.id, sale_date: entry.date, amount: entry.amount, memo: entry.memo ?? null }),
  fromRow: (row: Row): SalesEntry => ({ id: Number(row.id), date: String(row.sale_date), amount: Number(row.amount), memo: (row.memo as string | null) ?? undefined }),
}

export const inventoryRow = {
  toRow: (item: InventoryItem): Row => ({ id: item.id, name: item.name, qty: item.qty, min_qty: item.minQty, unit: item.unit }),
  fromRow: (row: Row): InventoryItem => ({ id: Number(row.id), name: String(row.name), qty: Number(row.qty), minQty: Number(row.min_qty), unit: String(row.unit) }),
}

export const reorderRow = {
  toRow: (request: ReorderRequest): Row => ({ id: request.id, item_id: request.itemId, item_name: request.itemName, requested_at: request.requestedAt, status: request.status }),
  fromRow: (row: Row): ReorderRequest => ({ id: Number(row.id), itemId: Number(row.item_id), itemName: String(row.item_name), requestedAt: String(row.requested_at), status: row.status as ReorderRequest['status'] }),
}

export const groupOrderRow = {
  toRow: (order: GroupOrder): Row => ({ id: order.id, customer: order.customer, items_summary: order.itemsSummary, quantity: order.quantity, pickup_time: order.pickupTime, status: order.status }),
  fromRow: (row: Row): GroupOrder => ({ id: Number(row.id), customer: String(row.customer), itemsSummary: String(row.items_summary), quantity: Number(row.quantity), pickupTime: String(row.pickup_time), status: row.status as GroupOrder['status'] }),
}
