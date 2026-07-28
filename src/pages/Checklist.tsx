import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import type { AppUser, ChecklistItem } from '../data/mockData'

export default function Checklist({
  currentUser,
  checklist,
  upsertChecklistItem,
}: {
  currentUser: AppUser
  checklist: ChecklistItem[]
  upsertChecklistItem: (item: ChecklistItem) => void
}) {
  const [newItems, setNewItems] = useState({ 오픈: '', 마감: '' })
  const canAdd = currentUser.role !== 'staff'

  const toggle = (item: ChecklistItem) => upsertChecklistItem({ ...item, done: !item.done })

  const addItem = (group: '오픈' | '마감') => {
    const label = newItems[group].trim()
    if (!label) return
    upsertChecklistItem({ id: Date.now(), group, label, done: false, createdAt: new Date().toISOString() })
    setNewItems({ ...newItems, [group]: '' })
  }

  return (
    <section className="checklist-columns">
      {(['오픈', '마감'] as const).map((group) => (
        <div className="panel page-panel" key={group}>
          <div className="panel-header">
            <div><p className="eyebrow">{group === '오픈' ? 'OPEN' : 'CLOSE'}</p><h2>{group} 체크리스트</h2></div>
            <span className="count-badge">{checklist.filter((item) => item.group === group && item.done).length}/{checklist.filter((item) => item.group === group).length}</span>
          </div>
          {canAdd && (
            <form className="checklist-add" onSubmit={(event) => { event.preventDefault(); addItem(group) }}>
              <input value={newItems[group]} onChange={(event) => setNewItems({ ...newItems, [group]: event.target.value })} placeholder={`${group} 체크 내용 추가`} />
              <button type="submit">추가</button>
            </form>
          )}
          <div className="checklist-list">
            {checklist.filter((item) => item.group === group).map((item) => (
              <label className={item.done ? 'check-item done' : 'check-item'} key={item.id}>
                <input type="checkbox" checked={item.done} onChange={() => toggle(item)} />
                <span className="custom-check"><CheckCircle2 size={20} /></span>
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
