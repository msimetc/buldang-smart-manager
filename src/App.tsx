import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Boxes,
  CalendarDays,
  ClipboardCheck,
  Clock3,
  DollarSign,
  LayoutDashboard,
  MessageSquareText,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import {
  attendanceSeed,
  chatSeed,
  checklistSeed,
  groupOrderSeed,
  handoverSeed,
  inventorySeed,
  reorderRequestSeed,
  salesEntrySeed,
  shiftSeed,
  userSeed,
} from './data/mockData'
import type { AppUser, LoginEvent } from './data/mockData'
import {
  attendanceRow,
  chatRow,
  checklistRow,
  employeeRow,
  groupOrderRow,
  handoverRow,
  inventoryRow,
  loginEventRow,
  reorderRow,
  salesRow,
  shiftRow,
} from './data/rowMappers'
import { useSyncedCollection, useLocalOnly } from './lib/sync'
import { isSupabaseConfigured } from './lib/supabaseClient'
import { downloadGoogleSheetsCsvBundle } from './lib/googleSheetsCsv'
import { formatFullDateKo, todayIso } from './lib/date'

import LoginScreen from './pages/LoginScreen'
import Dashboard from './pages/Dashboard'
import Schedule from './pages/Schedule'
import Attendance from './pages/Attendance'
import Checklist from './pages/Checklist'
import HandoverBoard from './pages/HandoverBoard'
import Chat from './pages/Chat'
import Employees from './pages/Employees'
import Payroll from './pages/Payroll'
import Sales from './pages/Sales'
import Inventory from './pages/Inventory'
import GroupOrders from './pages/GroupOrders'
import NotificationBell from './components/NotificationBell'
import SearchBox from './components/SearchBox'

type Page = 'dashboard' | 'schedule' | 'attendance' | 'checklist' | 'handover' | 'chat' | 'employees' | 'payroll' | 'sales' | 'inventory' | 'grouporders'

const menu = [
  { id: 'dashboard' as Page, label: '오늘', icon: LayoutDashboard },
  { id: 'schedule' as Page, label: '스케줄', icon: CalendarDays },
  { id: 'attendance' as Page, label: '출퇴근', icon: Clock3 },
  { id: 'checklist' as Page, label: '체크', icon: ClipboardCheck },
  { id: 'handover' as Page, label: '인수인계', icon: MessageSquareText },
  { id: 'chat' as Page, label: '채팅', icon: MessageSquareText },
  { id: 'employees' as Page, label: '직원', icon: Users },
]

const ownerMenu = [
  { id: 'employees' as Page, label: '직원 관리', icon: Users },
  { id: 'payroll' as Page, label: '급여 관리', icon: DollarSign },
  { id: 'sales' as Page, label: '매출 분석', icon: TrendingUp },
  { id: 'inventory' as Page, label: '재고·발주', icon: Boxes },
  { id: 'grouporders' as Page, label: '단체 주문', icon: ShoppingBag },
]

function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [currentUser, setCurrentUser] = useLocalOnly<AppUser | null>('buldang.currentUser.v2', null)
  const [noticeOpen, setNoticeOpen] = useState(true)
  const [syncStatus, setSyncStatus] = useState('')

  const employeesSync = useSyncedCollection({ table: 'employees', storageKey: 'buldang.employees.v2', seed: userSeed, ...employeeRow })
  const loginEventsSync = useSyncedCollection<LoginEvent>({ table: 'login_events', storageKey: 'buldang.loginEvents.v2', seed: [], ...loginEventRow })
  const checklistSync = useSyncedCollection({ table: 'checklist_items', storageKey: 'buldang.checklist.v2', seed: checklistSeed, ...checklistRow })
  const attendanceSync = useSyncedCollection({ table: 'attendance_logs', storageKey: 'buldang.attendance.v2', seed: attendanceSeed, ...attendanceRow })
  const handoverSync = useSyncedCollection({ table: 'handovers', storageKey: 'buldang.handovers.v2', seed: handoverSeed, ...handoverRow })
  const chatSync = useSyncedCollection({ table: 'chat_messages', storageKey: 'buldang.chat.v2', seed: chatSeed, ...chatRow })
  const shiftsSync = useSyncedCollection({ table: 'shifts', storageKey: 'buldang.shifts.v2', seed: shiftSeed, ...shiftRow })
  const salesSync = useSyncedCollection({ table: 'sales_entries', storageKey: 'buldang.sales.v2', seed: salesEntrySeed, ...salesRow })
  const inventorySync = useSyncedCollection({ table: 'inventory_items', storageKey: 'buldang.inventory.v2', seed: inventorySeed, ...inventoryRow })
  const reorderSync = useSyncedCollection({ table: 'reorder_requests', storageKey: 'buldang.reorders.v2', seed: reorderRequestSeed, ...reorderRow })
  const groupOrderSync = useSyncedCollection({ table: 'group_orders', storageKey: 'buldang.groupOrders.v2', seed: groupOrderSeed, ...groupOrderRow })

  const employees = employeesSync.items
  const shifts = shiftsSync.items
  const checklist = checklistSync.items
  const handovers = handoverSync.items
  const inventoryItems = inventorySync.items

  const today = todayIso()
  const todayShifts = useMemo(() => shifts.filter((shift) => shift.date === today), [shifts, today])
  const unreadHandovers = handovers.filter((item) => !item.read)
  const incompleteChecklistCount = checklist.filter((item) => !item.done).length
  const lowStockItems = inventoryItems.filter((item) => item.qty < item.minQty)

  const estimatedPayroll = useMemo(() => {
    return todayShifts.reduce((sum, shift) => {
      const member = employees.find((item) => item.id === shift.employeeId)
      if (!member) return sum
      const [sh, sm] = shift.start.split(':').map(Number)
      const [eh, em] = shift.end.split(':').map(Number)
      const hours = eh + em / 60 - (sh + sm / 60)
      return sum + hours * member.hourlyWage
    }, 0)
  }, [todayShifts, employees])

  const handleExportSheets = () => {
    downloadGoogleSheetsCsvBundle({ users: employees, loginEvents: loginEventsSync.items, checklist, attendanceLogs: attendanceSync.items, handovers, messages: chatSync.items })
    setSyncStatus('Google Sheets에 붙여넣을 CSV 6개를 내려받았습니다.')
  }

  const handleLogin = (user: AppUser) => {
    setCurrentUser(user)
    loginEventsSync.upsertItem({ id: Date.now(), userId: user.id, name: user.name, role: user.title, loggedAt: new Date().toLocaleString('ko-KR') })
  }

  if (!currentUser) return <LoginScreen users={employees} onLogin={handleLogin} />

  const availableOwnerMenu = currentUser.role === 'owner' ? ownerMenu : []
  const availableMenu = menu.filter((item) => currentUser.role === 'owner' || !['schedule'].includes(item.id))

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Store size={22} /></div>
          <div><strong>불당점 스마트 매니저</strong><span>맘스터치 천안 불당점</span></div>
        </div>

        <nav>
          {availableMenu.map((item) => {
            const Icon = item.icon
            return <button key={item.id} className={page === item.id ? 'nav-item active' : 'nav-item'} onClick={() => setPage(item.id)}><Icon size={19} /><span>{item.label}</span></button>
          })}
        </nav>

        {availableOwnerMenu.length > 0 && (
          <div className="sidebar-section">
            <p>운영 관리</p>
            {availableOwnerMenu.map((item) => {
              const Icon = item.icon
              return <button key={item.id} className={page === item.id ? 'nav-item muted active' : 'nav-item muted'} onClick={() => setPage(item.id)}><Icon size={19} /><span>{item.label}</span></button>
            })}
          </div>
        )}

        <div className="owner-card">
          <div className="avatar">{currentUser.name.slice(0, 1)}</div>
          <div><strong>{currentUser.name}</strong><span>{currentUser.title}</span></div>
          <button className="logout-button" onClick={() => { setCurrentUser(null); setPage('dashboard') }}>나가기</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><p className="eyebrow">{formatFullDateKo(new Date())}</p><h1>{pageTitle(page)}</h1></div>
          <div className="top-actions">
            <SearchBox employees={employees} checklist={checklist} handovers={handovers} groupOrders={groupOrderSync.items} onNavigate={setPage} />
            <NotificationBell unreadHandovers={unreadHandovers} lowStockItems={lowStockItems} incompleteChecklistCount={incompleteChecklistCount} onNavigate={setPage} />
          </div>
        </header>

        {noticeOpen && (
          <div className="alert-banner">
            <AlertTriangle size={20} />
            <div>
              <strong>{currentUser.name} 계정으로 로그인했습니다.</strong>
              <span>{isSupabaseConfigured ? '실시간 저장소: Supabase (모든 직원 화면에 공유됩니다)' : '실시간 저장소가 아직 연결되지 않았습니다. 이 기기에만 저장됩니다.'}</span>
            </div>
            <button onClick={() => setNoticeOpen(false)} aria-label="알림 닫기"><X size={18} /></button>
          </div>
        )}
        {currentUser.role === 'owner' && <SyncPanel status={syncStatus} onExport={handleExportSheets} />}

        {page === 'dashboard' && <Dashboard currentUser={currentUser} employees={employees} todayShifts={todayShifts} estimatedPayroll={estimatedPayroll} checklist={checklist} handovers={handovers} inventoryItems={inventoryItems} setPage={setPage} />}
        {page === 'schedule' && currentUser.role === 'owner' && <Schedule employees={employees} shifts={shifts} upsertShift={shiftsSync.upsertItem} removeShift={shiftsSync.removeItem} />}
        {page === 'attendance' && <Attendance currentUser={currentUser} attendanceLogs={attendanceSync.items} upsertAttendanceLog={attendanceSync.upsertItem} todayShifts={todayShifts} />}
        {page === 'checklist' && <Checklist currentUser={currentUser} checklist={checklist} upsertChecklistItem={checklistSync.upsertItem} />}
        {page === 'handover' && <HandoverBoard currentUser={currentUser} handovers={handovers} upsertHandover={handoverSync.upsertItem} />}
        {page === 'chat' && <Chat currentUser={currentUser} messages={chatSync.items} upsertMessage={chatSync.upsertItem} />}
        {page === 'employees' && currentUser.role === 'owner' && (
          <Employees employees={employees} upsertEmployee={employeesSync.upsertItem} removeEmployee={employeesSync.removeItem} loginEvents={loginEventsSync.items} currentUser={currentUser} onCurrentUserResigned={() => setCurrentUser(null)} />
        )}
        {page === 'payroll' && currentUser.role === 'owner' && <Payroll employees={employees} shifts={shifts} />}
        {page === 'sales' && currentUser.role === 'owner' && <Sales salesEntries={salesSync.items} upsertSalesEntry={salesSync.upsertItem} />}
        {page === 'inventory' && currentUser.role === 'owner' && <Inventory inventoryItems={inventoryItems} upsertInventoryItem={inventorySync.upsertItem} reorderRequests={reorderSync.items} upsertReorderRequest={reorderSync.upsertItem} />}
        {page === 'grouporders' && currentUser.role === 'owner' && <GroupOrders groupOrders={groupOrderSync.items} upsertGroupOrder={groupOrderSync.upsertItem} />}
      </main>
    </div>
  )
}

function SyncPanel({ status, onExport }: { status: string; onExport: () => void }) {
  const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL as string | undefined
  return (
    <section className="sync-panel">
      <div>
        <strong>{isSupabaseConfigured ? 'Supabase 실시간 연결됨' : 'Google Sheets 백업 모드'}</strong>
        <span>직원, 로그인 기록, 체크리스트, 출퇴근, 인수인계, 채팅 데이터를 CSV로 내려받아 Google Sheet에 백업할 수 있습니다.</span>
        {status && <small>{status}</small>}
      </div>
      <div className="sync-actions">
        <button onClick={onExport}>시트용 CSV 내려받기</button>
        {sheetUrl && <a className="sync-link" href={sheetUrl} target="_blank" rel="noreferrer">Google Sheet 열기</a>}
      </div>
    </section>
  )
}

function pageTitle(page: Page) {
  return {
    dashboard: '오늘의 매장 현황',
    schedule: '근무 스케줄',
    attendance: '출퇴근 관리',
    checklist: '오픈·마감 체크',
    handover: '인수인계',
    chat: '매장 채팅',
    employees: '직원 관리',
    payroll: '급여 관리',
    sales: '매출 분석',
    inventory: '재고·발주',
    grouporders: '단체 주문',
  }[page]
}

export default App
