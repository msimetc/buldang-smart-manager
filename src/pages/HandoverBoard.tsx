import { useState } from 'react'
import type { FormEvent } from 'react'
import type { AppUser, Handover } from '../data/mockData'
import { nowLabel } from '../lib/date'
import { HandoverItem } from './shared'

export default function HandoverBoard({
  currentUser,
  handovers,
  upsertHandover,
}: {
  currentUser: AppUser
  handovers: Handover[]
  upsertHandover: (item: Handover) => void
}) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<{ level: Handover['level']; title: string; detail: string }>({ level: '일반', title: '', detail: '' })

  const markRead = (item: Handover) => upsertHandover({ ...item, read: true })

  const addHandover = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.detail.trim()) return
    upsertHandover({ id: Date.now(), level: form.level, title: form.title.trim(), detail: form.detail.trim(), author: currentUser.name, time: nowLabel(), read: false })
    setForm({ level: '일반', title: '', detail: '' })
    setShowForm(false)
  }

  return (
    <section className="panel page-panel">
      <div className="panel-header">
        <div><p className="eyebrow">HANDOVER BOARD</p><h2>인수인계 게시판</h2></div>
        <button className="primary-button" onClick={() => setShowForm((value) => !value)}>{showForm ? '닫기' : '+ 새 인수인계'}</button>
      </div>

      {showForm && (
        <form className="handover-form" onSubmit={addHandover}>
          <select value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value as Handover['level'] })}>
            <option value="일반">일반</option>
            <option value="확인">확인</option>
            <option value="긴급">긴급</option>
          </select>
          <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="제목" />
          <textarea value={form.detail} onChange={(event) => setForm({ ...form, detail: event.target.value })} placeholder="내용" rows={3} />
          <button type="submit">등록</button>
        </form>
      )}

      <div className="handover-list large">
        {handovers.map((item) => <HandoverItem key={item.id} item={item} onRead={() => markRead(item)} />)}
      </div>
    </section>
  )
}
