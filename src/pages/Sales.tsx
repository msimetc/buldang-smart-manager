import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { SalesEntry } from '../data/mockData'
import { todayIso } from '../lib/date'

export default function Sales({ salesEntries, upsertSalesEntry }: { salesEntries: SalesEntry[]; upsertSalesEntry: (entry: SalesEntry) => void }) {
  const [form, setForm] = useState({ date: todayIso(), amount: '', memo: '' })

  const sorted = useMemo(() => [...salesEntries].sort((a, b) => b.date.localeCompare(a.date)), [salesEntries])
  const total = salesEntries.reduce((sum, entry) => sum + entry.amount, 0)
  const average = salesEntries.length > 0 ? Math.round(total / salesEntries.length) : 0
  const recent = sorted.slice(0, 7)
  const maxAmount = Math.max(1, ...recent.map((entry) => entry.amount))

  const addEntry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const amount = Number(form.amount)
    if (!form.date || !amount) return
    upsertSalesEntry({ id: Date.now(), date: form.date, amount, memo: form.memo.trim() || undefined })
    setForm({ date: todayIso(), amount: '', memo: '' })
  }

  return (
    <section className="panel page-panel">
      <div className="panel-header"><div><p className="eyebrow">SALES</p><h2>매출 분석</h2></div></div>

      <div className="sales-stats">
        <div className="sales-stat"><span>누적 매출</span><strong>{total.toLocaleString()}원</strong></div>
        <div className="sales-stat"><span>건당 평균</span><strong>{average.toLocaleString()}원</strong></div>
        <div className="sales-stat"><span>기록 건수</span><strong>{salesEntries.length}건</strong></div>
      </div>

      <form className="sales-form" onSubmit={addEntry}>
        <input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
        <input type="number" min={0} value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} placeholder="매출 금액" />
        <input value={form.memo} onChange={(event) => setForm({ ...form, memo: event.target.value })} placeholder="메모 (선택)" />
        <button type="submit">기록 추가</button>
      </form>

      <div className="sales-chart">
        {recent.slice().reverse().map((entry) => (
          <div className="sales-bar-row" key={entry.id}>
            <span className="sales-bar-date">{entry.date.slice(5)}</span>
            <div className="sales-bar-track"><div className="sales-bar-fill" style={{ width: `${(entry.amount / maxAmount) * 100}%` }} /></div>
            <span className="sales-bar-value">{entry.amount.toLocaleString()}원</span>
          </div>
        ))}
        {recent.length === 0 && <p className="empty-hint">매출 기록이 아직 없습니다.</p>}
      </div>

      <table>
        <thead><tr><th>날짜</th><th>금액</th><th>메모</th></tr></thead>
        <tbody>
          {sorted.map((entry) => <tr key={entry.id}><td>{entry.date}</td><td>{entry.amount.toLocaleString()}원</td><td>{entry.memo ?? '-'}</td></tr>)}
          {sorted.length === 0 && <tr><td colSpan={3}>매출 기록이 없습니다.</td></tr>}
        </tbody>
      </table>
    </section>
  )
}
