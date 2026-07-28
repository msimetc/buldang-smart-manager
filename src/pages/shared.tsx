import type { ReactNode } from 'react'
import type { Handover } from '../data/mockData'

export function HandoverItem({ item, onRead }: { item: Handover; onRead?: () => void }) {
  return (
    <article className="handover-item">
      <span className={`level ${levelClass(item.level)}`}>{item.level}</span>
      <div><strong>{item.title}</strong><p>{item.detail}</p><small>{item.author} · {item.time}</small></div>
      <button onClick={onRead} disabled={!onRead}>{item.read ? '확인 완료' : '확인하기'}</button>
    </article>
  )
}

function levelClass(level: string) {
  return { 긴급: 'urgent', 확인: 'confirm', 일반: 'normal' }[level] ?? 'normal'
}

export function StatCard({ icon, label, value, hint, warning = false }: { icon: ReactNode; label: string; value: string; hint: string; warning?: boolean }) {
  return (
    <div className={warning ? 'stat-card warning' : 'stat-card'}>
      <div className="stat-icon">{icon}</div>
      <div><span>{label}</span><strong>{value}</strong><small>{hint}</small></div>
    </div>
  )
}
