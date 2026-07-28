import { useState } from 'react'
import type { FormEvent } from 'react'
import type { GroupOrder } from '../data/mockData'

export default function GroupOrders({ groupOrders, upsertGroupOrder }: { groupOrders: GroupOrder[]; upsertGroupOrder: (order: GroupOrder) => void }) {
  const [form, setForm] = useState({ customer: '', itemsSummary: '', quantity: '', pickupTime: '' })

  const addOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.customer.trim() || !form.itemsSummary.trim() || !form.pickupTime.trim()) return
    upsertGroupOrder({ id: Date.now(), customer: form.customer.trim(), itemsSummary: form.itemsSummary.trim(), quantity: Number(form.quantity) || 1, pickupTime: form.pickupTime.trim(), status: '준비중' })
    setForm({ customer: '', itemsSummary: '', quantity: '', pickupTime: '' })
  }

  const toggleStatus = (order: GroupOrder) => upsertGroupOrder({ ...order, status: order.status === '준비중' ? '완료' : '준비중' })

  return (
    <section className="panel page-panel">
      <div className="panel-header"><div><p className="eyebrow">GROUP ORDERS</p><h2>단체 주문 관리</h2></div></div>

      <form className="group-order-form" onSubmit={addOrder}>
        <input value={form.customer} onChange={(event) => setForm({ ...form, customer: event.target.value })} placeholder="주문 고객/업체명" />
        <input value={form.itemsSummary} onChange={(event) => setForm({ ...form, itemsSummary: event.target.value })} placeholder="주문 내용 (예: 싸이버거 세트 60개)" />
        <input type="number" min={1} value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} placeholder="수량" />
        <input value={form.pickupTime} onChange={(event) => setForm({ ...form, pickupTime: event.target.value })} placeholder="픽업 일시 (예: 07-28 18:00)" />
        <button type="submit">주문 등록</button>
      </form>

      <table>
        <thead><tr><th>고객/업체</th><th>내용</th><th>수량</th><th>픽업 일시</th><th>상태</th></tr></thead>
        <tbody>
          {[...groupOrders].sort((a, b) => a.pickupTime.localeCompare(b.pickupTime)).map((order) => (
            <tr key={order.id}>
              <td>{order.customer}</td><td>{order.itemsSummary}</td><td>{order.quantity}</td><td>{order.pickupTime}</td>
              <td><button className={order.status === '준비중' ? 'danger-button' : 'secondary-button'} onClick={() => toggleStatus(order)}>{order.status}</button></td>
            </tr>
          ))}
          {groupOrders.length === 0 && <tr><td colSpan={5}>등록된 단체 주문이 없습니다.</td></tr>}
        </tbody>
      </table>
    </section>
  )
}
