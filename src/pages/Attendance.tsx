import { LogIn, QrCode, ShieldCheck } from 'lucide-react'
import type { AppUser, AttendanceLog, Shift } from '../data/mockData'
import { formatFullDateKo, nowLabel } from '../lib/date'

export default function Attendance({
  currentUser,
  attendanceLogs,
  upsertAttendanceLog,
  todayShifts,
}: {
  currentUser: AppUser
  attendanceLogs: AttendanceLog[]
  upsertAttendanceLog: (log: AttendanceLog) => void
  todayShifts: Shift[]
}) {
  const myLog = attendanceLogs.find((log) => log.name === currentUser.name)
  const clockedIn = myLog?.status === 'QR 출근'

  const toggleQrClock = () => {
    const time = nowLabel()
    if (clockedIn) {
      upsertAttendanceLog({ ...myLog!, qr: time, status: 'QR 퇴근', type: 'working' })
      return
    }
    const mySchedule = todayShifts.find((shift) => shift.employeeId === currentUser.id)
    upsertAttendanceLog({
      id: myLog?.id ?? Date.now(),
      name: currentUser.name,
      schedule: mySchedule?.start ?? myLog?.schedule ?? '-',
      fingerprint: myLog?.fingerprint ?? '-',
      qr: time,
      status: 'QR 출근',
      type: 'upcoming',
    })
  }

  return (
    <section className="attendance-layout">
      <div className="panel attendance-card">
        <div className="clock-display"><span>현재 시간</span><strong>{nowLabel()}</strong><small>{formatFullDateKo(new Date())}</small></div>
        <div className="attendance-methods">
          <div className="method-card primary"><ShieldCheck size={24} /><div><strong>지문 기록기 연동</strong><span>주 출퇴근 기준</span></div></div>
          <div className="method-card"><QrCode size={24} /><div><strong>QR 보조 출퇴근</strong><span>지문 누락·장비 장애용</span></div></div>
        </div>
        <button className={clockedIn ? 'clock-button out' : 'clock-button'} onClick={toggleQrClock}>
          <LogIn size={24} />{clockedIn ? 'QR 퇴근 기록하기' : 'QR 출근 기록하기'}
        </button>
        <p>{clockedIn ? `${currentUser.name}님 QR 출근 상태입니다. 관리자 검토 대상으로 저장됩니다.` : '지문 기록이 없을 때만 QR 보조 출퇴근을 사용합니다.'}</p>
      </div>
      <div className="panel page-panel">
        <div className="panel-header"><div><p className="eyebrow">ATTENDANCE</p><h2>오늘 출퇴근 기록</h2></div></div>
        <div className="sync-banner">
          <ShieldCheck size={19} />
          <div><strong>지문 기록기 연동 대기</strong><span>장비 연동 가능 여부가 확인되면 이 화면에 자동 동기화됩니다. QR 기록은 보조 기록으로 저장됩니다.</span></div>
        </div>
        <table>
          <thead><tr><th>직원</th><th>예정</th><th>지문 기록</th><th>QR 기록</th><th>상태</th></tr></thead>
          <tbody>
            {attendanceLogs.map((log) => (
              <tr key={log.id}>
                <td>{log.name}</td><td>{log.schedule}</td><td>{log.fingerprint}</td><td>{log.qr}</td>
                <td><span className={`status-chip ${log.type}`}>{log.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
