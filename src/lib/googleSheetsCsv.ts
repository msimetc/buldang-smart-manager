import type { AppUser, AttendanceLog, ChatMessage, ChecklistItem, Handover, LoginEvent } from '../data/mockData'
import { downloadCsv, toCsv } from './csv'

export type SheetSnapshot = {
  users: AppUser[]
  loginEvents: LoginEvent[]
  checklist: ChecklistItem[]
  attendanceLogs: AttendanceLog[]
  handovers: Handover[]
  messages: ChatMessage[]
}

type SheetFile = {
  filename: string
  csv: string
}

export function buildSheetFiles(snapshot: SheetSnapshot): SheetFile[] {
  return [
    {
      filename: '01_employees.csv',
      csv: toCsv(['id', 'name', 'role', 'title', 'status', 'startedAt', 'resignedAt'], snapshot.users.map((user) => [user.id, user.name, user.role, user.title, user.status, user.startedAt, user.resignedAt ?? ''])),
    },
    {
      filename: '02_login_events.csv',
      csv: toCsv(['id', 'userId', 'name', 'role', 'loggedAt'], snapshot.loginEvents.map((event) => [event.id, event.userId, event.name, event.role, event.loggedAt])),
    },
    {
      filename: '03_checklist.csv',
      csv: toCsv(['id', 'group', 'label', 'done', 'createdAt'], snapshot.checklist.map((item) => [item.id, item.group, item.label, item.done, item.createdAt ?? ''])),
    },
    {
      filename: '04_attendance_logs.csv',
      csv: toCsv(['id', 'name', 'schedule', 'fingerprint', 'qr', 'status', 'type'], snapshot.attendanceLogs.map((log) => [log.id, log.name, log.schedule, log.fingerprint, log.qr, log.status, log.type])),
    },
    {
      filename: '05_handovers.csv',
      csv: toCsv(['id', 'level', 'title', 'detail', 'author', 'time', 'read'], snapshot.handovers.map((item) => [item.id, item.level, item.title, item.detail, item.author, item.time, item.read])),
    },
    {
      filename: '06_chat_messages.csv',
      csv: toCsv(['id', 'room', 'author', 'role', 'text', 'time', 'mine', 'notice'], snapshot.messages.map((message) => [message.id, message.room, message.author, message.role, message.text, message.time, Boolean(message.mine), Boolean(message.notice)])),
    },
  ]
}

export function downloadGoogleSheetsCsvBundle(snapshot: SheetSnapshot) {
  buildSheetFiles(snapshot).forEach((file, index) => {
    window.setTimeout(() => downloadCsv(file.filename, file.csv), index * 150)
  })
}
