import { useMemo } from 'react'
import type { AppUser, Shift } from '../data/mockData'
import { currentWeekDates, formatShortDateKo } from '../lib/date'
import { downloadCsv, toCsv } from '../lib/csv'

function shiftHours(shift: Shift) {
  const [sh, sm] = shift.start.split(':').map(Number)
  const [eh, em] = shift.end.split(':').map(Number)
  return eh + em / 60 - (sh + sm / 60)
}

export default function Payroll({ employees, shifts }: { employees: AppUser[]; shifts: Shift[] }) {
  const weekDates = currentWeekDates()
  const activeEmployees = employees.filter((employee) => employee.status === 'active' && employee.role !== 'owner')

  const rows = useMemo(() => {
    return activeEmployees.map((employee) => {
      const employeeShifts = shifts.filter((shift) => shift.employeeId === employee.id && weekDates.includes(shift.date))
      const hours = employeeShifts.reduce((sum, shift) => sum + shiftHours(shift), 0)
      return { employee, hours, pay: Math.round(hours * employee.hourlyWage) }
    })
  }, [activeEmployees, shifts, weekDates])

  const totalPay = rows.reduce((sum, row) => sum + row.pay, 0)

  const exportCsv = () => {
    const csv = toCsv(['이름', '직책', '이번 주 근무시간', '시급', '예상 급여'], rows.map((row) => [row.employee.name, row.employee.title, row.hours.toFixed(1), row.employee.hourlyWage, row.pay]))
    downloadCsv(`payroll_${weekDates[0]}_${weekDates[6]}.csv`, csv)
  }

  return (
    <section className="panel page-panel">
      <div className="panel-header">
        <div><p className="eyebrow">PAYROLL</p><h2>{formatShortDateKo(weekDates[0])} - {formatShortDateKo(weekDates[6])} 급여</h2></div>
        <button className="primary-button" onClick={exportCsv}>엑셀(CSV) 다운로드</button>
      </div>
      <table>
        <thead><tr><th>이름</th><th>직책</th><th>이번 주 근무시간</th><th>시급</th><th>예상 급여</th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.employee.id}>
              <td>{row.employee.name}</td>
              <td>{row.employee.title}</td>
              <td>{row.hours.toFixed(1)}시간</td>
              <td>{row.employee.hourlyWage.toLocaleString()}원</td>
              <td>{row.pay.toLocaleString()}원</td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={5}>이번 주 근무 스케줄이 없습니다.</td></tr>}
        </tbody>
        {rows.length > 0 && (
          <tfoot><tr><td colSpan={4}><strong>합계</strong></td><td><strong>{totalPay.toLocaleString()}원</strong></td></tr></tfoot>
        )}
      </table>
    </section>
  )
}
