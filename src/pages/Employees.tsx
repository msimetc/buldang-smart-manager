import { useState } from 'react'
import type { FormEvent } from 'react'
import type { AppUser, LoginEvent } from '../data/mockData'

const colorPalette = ['#F7C873', '#A7D7C5', '#B8C6F2', '#F4B6C2', '#CDB4DB', '#FFD6A5', '#9AD0C2', '#F0B7A4']

export default function Employees({
  employees,
  upsertEmployee,
  removeEmployee,
  loginEvents,
  currentUser,
  onCurrentUserResigned,
}: {
  employees: AppUser[]
  upsertEmployee: (user: AppUser) => void
  removeEmployee: (id: string) => void
  loginEvents: LoginEvent[]
  currentUser: AppUser
  onCurrentUserResigned: () => void
}) {
  const [form, setForm] = useState({ name: '', title: '알바', role: 'staff' as AppUser['role'], password: '', hourlyWage: 10320 })
  const [passwordDrafts, setPasswordDrafts] = useState<Record<string, string>>({})

  const addEmployee = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = form.name.trim()
    const password = form.password.trim()
    if (!name || !password) return
    upsertEmployee({
      id: 'user-' + Date.now(),
      name,
      title: form.title.trim() || roleLabel(form.role),
      role: form.role,
      password,
      status: 'active',
      startedAt: new Date().toISOString().slice(0, 10),
      hourlyWage: form.hourlyWage,
      color: colorPalette[employees.length % colorPalette.length],
    })
    setForm({ name: '', title: '알바', role: 'staff', password: '', hourlyWage: 10320 })
  }

  const updatePassword = (user: AppUser) => {
    const password = (passwordDrafts[user.id] ?? '').trim()
    if (!password) return
    upsertEmployee({ ...user, password })
    setPasswordDrafts({ ...passwordDrafts, [user.id]: '' })
  }

  const updateStatus = (user: AppUser, status: AppUser['status']) => {
    upsertEmployee({ ...user, status, resignedAt: status === 'resigned' ? new Date().toISOString().slice(0, 10) : undefined })
    if (currentUser.id === user.id && status === 'resigned') onCurrentUserResigned()
  }

  const deleteEmployee = (target: AppUser) => {
    if (target.id === currentUser.id) {
      window.alert('현재 로그인한 계정은 삭제할 수 없습니다.')
      return
    }
    if (target.role === 'owner' && employees.filter((user) => user.role === 'owner').length <= 1) {
      window.alert('마지막 남은 사장님 계정은 삭제할 수 없습니다.')
      return
    }
    if (!window.confirm(`${target.name} 계정을 완전히 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.`)) return
    removeEmployee(target.id)
  }

  return (
    <section className="employees-layout">
      <div className="panel page-panel">
        <div className="panel-header">
          <div><p className="eyebrow">EMPLOYEES</p><h2>직원 계정 관리</h2></div>
          <span className="count-badge">{employees.filter((user) => user.status === 'active').length}명 재직</span>
        </div>
        <form className="employee-form" onSubmit={addEmployee}>
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="직원 이름" />
          <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="직책" />
          <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as AppUser['role'] })}>
            <option value="staff">직원</option>
            <option value="manager">책임 근무자</option>
            <option value="owner">사장님</option>
          </select>
          <input type="number" min={0} value={form.hourlyWage} onChange={(event) => setForm({ ...form, hourlyWage: Number(event.target.value) })} placeholder="시급" />
          <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="초기 비밀번호" />
          <button type="submit">직원 추가</button>
        </form>

        <div className="employee-list">
          {employees.map((user) => (
            <article className={user.status === 'resigned' ? 'employee-row resigned' : 'employee-row'} key={user.id}>
              <div className="avatar">{user.name.slice(0, 1)}</div>
              <div className="employee-main">
                <strong>{user.name}</strong>
                <span>{user.title} · {roleLabel(user.role)} · {user.status === 'active' ? '재직' : '퇴사'} · 시급 {user.hourlyWage.toLocaleString()}원</span>
                <small>입사일 {user.startedAt}{user.resignedAt ? ' · 퇴사일 ' + user.resignedAt : ''}</small>
              </div>
              <div className="password-tools">
                <input type="password" value={passwordDrafts[user.id] ?? ''} onChange={(event) => setPasswordDrafts({ ...passwordDrafts, [user.id]: event.target.value })} placeholder="새 비밀번호" />
                <button onClick={() => updatePassword(user)}>변경</button>
              </div>
              <div className="employee-actions">
                {user.status === 'active'
                  ? <button className="danger-button" disabled={user.id === currentUser.id} onClick={() => updateStatus(user, 'resigned')}>퇴사 처리</button>
                  : <button className="secondary-button" onClick={() => updateStatus(user, 'active')}>복직</button>}
                <button className="delete-button" disabled={user.id === currentUser.id} onClick={() => deleteEmployee(user)}>완전 삭제</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="panel page-panel">
        <div className="panel-header"><div><p className="eyebrow">LOGIN LOG</p><h2>직원별 로그인 기록</h2></div></div>
        <table>
          <thead><tr><th>이름</th><th>권한</th><th>로그인 시각</th></tr></thead>
          <tbody>
            {loginEvents.length === 0
              ? <tr><td colSpan={3}>아직 로그인 기록이 없습니다.</td></tr>
              : [...loginEvents].sort((a, b) => b.id - a.id).slice(0, 20).map((event) => <tr key={event.id}><td>{event.name}</td><td>{event.role}</td><td>{event.loggedAt}</td></tr>)}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function roleLabel(role: AppUser['role']) {
  return { owner: '사장님', manager: '책임 근무자', staff: '직원' }[role]
}
