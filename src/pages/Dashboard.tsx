import type { CSSProperties } from 'react'
import { AlertTriangle, CheckCircle2, ChevronRight, DollarSign, MessageSquareText, PackageCheck, Users } from 'lucide-react'
import type { AppUser, Handover, InventoryItem, Shift } from '../data/mockData'
import { nowHHMM } from '../lib/date'
import { HandoverItem, StatCard } from './shared'

type Page = 'dashboard' | 'schedule' | 'attendance' | 'checklist' | 'handover' | 'chat' | 'employees' | 'payroll' | 'sales' | 'inventory' | 'grouporders'

export default function Dashboard({
  currentUser,
  employees,
  todayShifts,
  estimatedPayroll,
  checklist,
  handovers,
  inventoryItems,
  setPage,
}: {
  currentUser: AppUser
  employees: AppUser[]
  todayShifts: Shift[]
  estimatedPayroll: number
  checklist: { done: boolean }[]
  handovers: Handover[]
  inventoryItems: InventoryItem[]
  setPage: (page: Page) => void
}) {
  const isOwner = currentUser.role === 'owner'
  const completed = checklist.filter((item) => item.done).length
  const unreadHandovers = handovers.filter((item) => !item.read).length
  const lowStock = inventoryItems.filter((item) => item.qty < item.minQty)
  const now = nowHHMM()

  return (
    <>
      <section className="stats-grid">
        <StatCard icon={<Users />} label="오늘 근무자" value={`${todayShifts.length}명`} hint={`현재 ${todayShifts.filter((shift) => shift.start <= now && shift.end > now).length}명 근무 중`} />
        <StatCard icon={<DollarSign />} label="예상 인건비" value={isOwner ? `${Math.round(estimatedPayroll).toLocaleString()}원` : '권한 없음'} hint={isOwner ? '오늘 배정 기준' : '사장님 전용'} />
        <StatCard icon={<MessageSquareText />} label="미확인 인수인계" value={`${unreadHandovers}건`} hint="확인하면 저장됨" />
        <StatCard icon={<PackageCheck />} label="재고 경고" value={`${lowStock.length}개`} hint={lowStock.map((item) => item.name).join(' · ') || '이상 없음'} warning={lowStock.length > 0} />
      </section>
      <section className="dashboard-grid">
        <div className="panel wide-panel">
          <div className="panel-header">
            <div><p className="eyebrow">LIVE</p><h2>오늘 근무 현황</h2></div>
            {isOwner && <button className="text-button" onClick={() => setPage('schedule')}>전체 스케줄 <ChevronRight size={16} /></button>}
          </div>
          <div className="shift-list">
            {todayShifts.length === 0 && <p className="empty-hint">오늘 등록된 근무가 없습니다.</p>}
            {todayShifts.map((shift) => {
              const member = employees.find((item) => item.id === shift.employeeId)
              const working = shift.start <= now && shift.end > now
              return (
                <div className="shift-row" key={shift.id}>
                  <span className="staff-dot" style={{ background: member?.color ?? '#ccc' }} />
                  <div className="shift-person"><strong>{member?.name ?? '알 수 없음'}</strong><span>{shift.position}</span></div>
                  <div className="shift-time">{shift.start} - {shift.end}</div>
                  <span className={working ? 'status-chip working' : 'status-chip upcoming'}>{working ? '근무 중' : shift.end <= now ? '근무 종료' : '예정'}</span>
                </div>
              )
            })}
          </div>
        </div>
        <div className="panel">
          <div className="panel-header">
            <div><p className="eyebrow">TODAY</p><h2>운영 체크</h2></div>
            <button className="text-button" onClick={() => setPage('checklist')}>보기 <ChevronRight size={16} /></button>
          </div>
          <div className="progress-ring-wrap">
            <div className="progress-ring" style={{ '--progress': `${(completed / Math.max(checklist.length, 1)) * 360}deg` } as CSSProperties}>
              <div><strong>{completed}/{checklist.length}</strong><span>완료</span></div>
            </div>
          </div>
          <div className="mini-list">
            <span><CheckCircle2 size={16} /> 체크 상태 실시간 저장</span>
            <span><AlertTriangle size={16} /> Supabase로 전 직원 공유</span>
          </div>
        </div>
        <div className="panel wide-panel">
          <div className="panel-header">
            <div><p className="eyebrow">HANDOVER</p><h2>중요 인수인계</h2></div>
            <button className="text-button" onClick={() => setPage('handover')}>전체 보기 <ChevronRight size={16} /></button>
          </div>
          <div className="handover-list">
            {handovers.slice(0, 3).map((item) => <HandoverItem key={item.id} item={item} />)}
          </div>
        </div>
        {isOwner && (
          <div className="panel highlight-panel">
            <p className="eyebrow">SUPABASE</p>
            <h2>실시간 공유 상태</h2>
            <p>직원들이 각자 폰으로 접속해도 채팅·체크리스트·인수인계·재고 현황이 실시간으로 동일하게 보입니다.</p>
            <button onClick={() => setPage('employees')}>직원 관리</button>
          </div>
        )}
      </section>
    </>
  )
}
