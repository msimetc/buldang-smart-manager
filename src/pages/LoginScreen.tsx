import { useState } from 'react'
import { ChevronRight, Store } from 'lucide-react'
import type { AppUser } from '../data/mockData'

export default function LoginScreen({ users, onLogin }: { users: AppUser[]; onLogin: (user: AppUser) => void }) {
  const [passwords, setPasswords] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const activeUsers = users.filter((user) => user.status === 'active')

  const tryLogin = (user: AppUser) => {
    if ((passwords[user.id] ?? '') !== user.password) {
      setError('비밀번호가 맞지 않습니다.')
      return
    }
    setError('')
    onLogin(user)
  }

  return (
    <main className="login-screen">
      <section className="login-panel">
        <div className="brand login-brand">
          <div className="brand-mark"><Store size={22} /></div>
          <div><strong>불당점 스마트 매니저</strong><span>실시간 매장 운영 관리</span></div>
        </div>
        <div>
          <p className="eyebrow">SELECT ACCOUNT</p>
          <h1>사용자 계정을 선택하세요</h1>
          <p className="login-copy">간편 PIN 로그인입니다. 계정과 비밀번호는 사장님 화면의 직원 관리에서 설정합니다.</p>
        </div>
        <div className="login-users">
          {error && <p className="login-error">{error}</p>}
          {activeUsers.map((user) => (
            <form className="login-user-form" key={user.id} onSubmit={(event) => { event.preventDefault(); tryLogin(user) }}>
              <span>{user.name.slice(0, 1)}</span>
              <div>
                <strong>{user.name}</strong>
                <small>{user.title}</small>
                <input type="password" value={passwords[user.id] ?? ''} onChange={(event) => setPasswords({ ...passwords, [user.id]: event.target.value })} placeholder="비밀번호" />
              </div>
              <button type="submit"><ChevronRight size={18} /></button>
            </form>
          ))}
        </div>
      </section>
    </main>
  )
}
