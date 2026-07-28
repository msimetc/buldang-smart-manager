import { useState } from 'react'
import type { FormEvent } from 'react'
import { X } from 'lucide-react'
import type { AppUser, Shift } from '../data/mockData'
import { currentWeekDates, formatShortDateKo, weekdayKo } from '../lib/date'

export default function Schedule({
  employees,
  shifts,
  upsertShift,
  removeShift,
}: {
  employees: AppUser[]
  shifts: Shift[]
  upsertShift: (shift: Shift) => void
  removeShift: (id: number) => void
}) {
  const weekDates = currentWeekDates()
  const activeEmployees = employees.filter((employee) => employee.status === 'active')
  const [form, setForm] = useState({ employeeId: activeEmployees[0]?.id ?? '', date: weekDates[0], start: '09:30', end: '17:00', position: '' })
  const [showForm, setShowForm] = useState(false)

  const addShift = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.employeeId || !form.position.trim()) return
    upsertShift({ id: Date.now(), employeeId: form.employeeId, date: form.date, start: form.start, end: form.end, position: form.position.trim() })
    setForm({ ...form, position: '' })
    setShowForm(false)
  }

  return (
    <section className="panel page-panel">
      <div className="panel-header">
        <div><p className="eyebrow">WEEKLY SCHEDULE</p><h2>{formatShortDateKo(weekDates[0])} - {formatShortDateKo(weekDates[6])}</h2></div>
        <button className="primary-button" onClick={() => setShowForm((value) => !value)}>{showForm ? '닫기' : '+ 근무 추가'}</button>
      </div>

      {showForm && (
        <form className="shift-form" onSubmit={addShift}>
          <select value={form.employeeId} onChange={(event) => setForm({ ...form, employeeId: event.target.value })}>
            {activeEmployees.map((employee) => <option key={employee.id} value={employee.id}>{employee.name}</option>)}
          </select>
          <select value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })}>
            {weekDates.map((date) => <option key={date} value={date}>{formatShortDateKo(date)}</option>)}
          </select>
          <input type="time" value={form.start} onChange={(event) => setForm({ ...form, start: event.target.value })} />
          <input type="time" value={form.end} onChange={(event) => setForm({ ...form, end: event.target.value })} />
          <input value={form.position} onChange={(event) => setForm({ ...form, position: event.target.value })} placeholder="포지션 (예: 카운터)" />
          <button type="submit">추가</button>
        </form>
      )}

      <div className="schedule-grid">
        <div className="schedule-corner">직원</div>
        {weekDates.map((date) => (
          <div className="day-head" key={date}><strong>{weekdayKo(new Date(`${date}T00:00:00`))}</strong><span>{Number(date.slice(-2))}</span></div>
        ))}
        {activeEmployees.map((employee) => (
          <div className="schedule-row" key={employee.id}>
            <div className="staff-cell">
              <span className="staff-dot" style={{ background: employee.color }} />
              <div><strong>{employee.name}</strong><span>{employee.title}</span></div>
            </div>
            {weekDates.map((date) => {
              const dayShifts = shifts.filter((shift) => shift.employeeId === employee.id && shift.date === date)
              return (
                <div className="schedule-cell" key={date}>
                  {dayShifts.map((shift) => (
                    <div className="shift-block" style={{ borderLeftColor: employee.color }} key={shift.id}>
                      <button className="shift-remove" aria-label="근무 삭제" onClick={() => removeShift(shift.id)}><X size={12} /></button>
                      <strong>{shift.start}</strong><span>{shift.end}</span><small>{shift.position}</small>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
