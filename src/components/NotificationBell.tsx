import { useState } from 'react'
import { AlertTriangle, Bell, ClipboardCheck, MessageSquareText, PackageCheck } from 'lucide-react'
import type { Handover, InventoryItem } from '../data/mockData'

type Page = 'dashboard' | 'schedule' | 'attendance' | 'checklist' | 'handover' | 'chat' | 'employees' | 'payroll' | 'sales' | 'inventory' | 'grouporders'

export default function NotificationBell({
  unreadHandovers,
  lowStockItems,
  incompleteChecklistCount,
  onNavigate,
}: {
  unreadHandovers: Handover[]
  lowStockItems: InventoryItem[]
  incompleteChecklistCount: number
  onNavigate: (page: Page) => void
}) {
  const [open, setOpen] = useState(false)
  const total = unreadHandovers.length + lowStockItems.length + (incompleteChecklistCount > 0 ? 1 : 0)

  return (
    <div className="notification-wrap">
      <button className="icon-button" aria-label="알림" onClick={() => setOpen((value) => !value)}>
        <Bell size={19} />
        {total > 0 && <span className="notification-dot" />}
      </button>
      {open && (
        <div className="notification-dropdown">
          <p className="notification-heading">알림 {total}건</p>
          {unreadHandovers.map((item) => (
            <button key={`handover-${item.id}`} className="notification-item" onClick={() => { onNavigate('handover'); setOpen(false) }}>
              <MessageSquareText size={16} /><span>{item.title}</span>
            </button>
          ))}
          {lowStockItems.map((item) => (
            <button key={`stock-${item.id}`} className="notification-item warning" onClick={() => { onNavigate('inventory'); setOpen(false) }}>
              <PackageCheck size={16} /><span>{item.name} 재고 부족 ({item.qty}{item.unit})</span>
            </button>
          ))}
          {incompleteChecklistCount > 0 && (
            <button className="notification-item" onClick={() => { onNavigate('checklist'); setOpen(false) }}>
              <ClipboardCheck size={16} /><span>미완료 체크 {incompleteChecklistCount}건</span>
            </button>
          )}
          {total === 0 && <p className="notification-empty"><AlertTriangle size={16} /> 새 알림이 없습니다.</p>}
        </div>
      )}
    </div>
  )
}
