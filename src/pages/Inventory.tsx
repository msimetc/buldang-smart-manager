import { useState } from 'react'
import type { FormEvent } from 'react'
import type { InventoryItem, ReorderRequest } from '../data/mockData'
import { nowLabel } from '../lib/date'

export default function Inventory({
  inventoryItems,
  upsertInventoryItem,
  reorderRequests,
  upsertReorderRequest,
}: {
  inventoryItems: InventoryItem[]
  upsertInventoryItem: (item: InventoryItem) => void
  reorderRequests: ReorderRequest[]
  upsertReorderRequest: (request: ReorderRequest) => void
}) {
  const [qtyDrafts, setQtyDrafts] = useState<Record<number, string>>({})
  const [newItem, setNewItem] = useState({ name: '', qty: '', minQty: '', unit: '개' })

  const saveQty = (item: InventoryItem) => {
    const draft = qtyDrafts[item.id]
    if (draft === undefined || draft === '') return
    upsertInventoryItem({ ...item, qty: Number(draft) })
    setQtyDrafts({ ...qtyDrafts, [item.id]: '' })
  }

  const requestReorder = (item: InventoryItem) => {
    upsertReorderRequest({ id: Date.now(), itemId: item.id, itemName: item.name, requestedAt: nowLabel(), status: '대기' })
  }

  const toggleRequestStatus = (request: ReorderRequest) => {
    upsertReorderRequest({ ...request, status: request.status === '대기' ? '완료' : '대기' })
  }

  const addItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newItem.name.trim()) return
    upsertInventoryItem({ id: Date.now(), name: newItem.name.trim(), qty: Number(newItem.qty) || 0, minQty: Number(newItem.minQty) || 0, unit: newItem.unit.trim() || '개' })
    setNewItem({ name: '', qty: '', minQty: '', unit: '개' })
  }

  return (
    <section className="employees-layout">
      <div className="panel page-panel">
        <div className="panel-header"><div><p className="eyebrow">INVENTORY</p><h2>재고 현황</h2></div><span className="count-badge">{inventoryItems.filter((item) => item.qty < item.minQty).length}개 부족</span></div>

        <form className="inventory-add-form" onSubmit={addItem}>
          <input value={newItem.name} onChange={(event) => setNewItem({ ...newItem, name: event.target.value })} placeholder="품목명" />
          <input type="number" value={newItem.qty} onChange={(event) => setNewItem({ ...newItem, qty: event.target.value })} placeholder="현재 수량" />
          <input type="number" value={newItem.minQty} onChange={(event) => setNewItem({ ...newItem, minQty: event.target.value })} placeholder="최소 수량" />
          <input value={newItem.unit} onChange={(event) => setNewItem({ ...newItem, unit: event.target.value })} placeholder="단위" />
          <button type="submit">품목 추가</button>
        </form>

        <table>
          <thead><tr><th>품목</th><th>현재 수량</th><th>최소 수량</th><th>수정</th><th>발주</th></tr></thead>
          <tbody>
            {inventoryItems.map((item) => (
              <tr key={item.id} className={item.qty < item.minQty ? 'low-stock-row' : ''}>
                <td>{item.name}</td>
                <td>{item.qty}{item.unit}</td>
                <td>{item.minQty}{item.unit}</td>
                <td>
                  <div className="inline-qty-edit">
                    <input type="number" value={qtyDrafts[item.id] ?? ''} onChange={(event) => setQtyDrafts({ ...qtyDrafts, [item.id]: event.target.value })} placeholder={String(item.qty)} />
                    <button onClick={() => saveQty(item)}>저장</button>
                  </div>
                </td>
                <td><button className="secondary-button" onClick={() => requestReorder(item)}>발주 요청</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel page-panel">
        <div className="panel-header"><div><p className="eyebrow">REORDER</p><h2>발주 요청 이력</h2></div></div>
        <table>
          <thead><tr><th>품목</th><th>요청 시각</th><th>상태</th></tr></thead>
          <tbody>
            {[...reorderRequests].sort((a, b) => b.id - a.id).map((request) => (
              <tr key={request.id}>
                <td>{request.itemName}</td>
                <td>{request.requestedAt}</td>
                <td><button className={request.status === '대기' ? 'danger-button' : 'secondary-button'} onClick={() => toggleRequestStatus(request)}>{request.status}</button></td>
              </tr>
            ))}
            {reorderRequests.length === 0 && <tr><td colSpan={3}>발주 요청 이력이 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
