import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import type { AppUser, ChecklistItem, GroupOrder, Handover } from '../data/mockData'

type Page = 'dashboard' | 'schedule' | 'attendance' | 'checklist' | 'handover' | 'chat' | 'employees' | 'payroll' | 'sales' | 'inventory' | 'grouporders'

type SearchResult = { key: string; label: string; hint: string; page: Page }

export default function SearchBox({
  employees,
  checklist,
  handovers,
  groupOrders,
  onNavigate,
}: {
  employees: AppUser[]
  checklist: ChecklistItem[]
  handovers: Handover[]
  groupOrders: GroupOrder[]
  onNavigate: (page: Page) => void
}) {
  const [query, setQuery] = useState('')

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const matches: SearchResult[] = []
    employees.forEach((user) => {
      if (user.name.toLowerCase().includes(q) || user.title.toLowerCase().includes(q)) {
        matches.push({ key: `emp-${user.id}`, label: user.name, hint: `직원 · ${user.title}`, page: 'employees' })
      }
    })
    checklist.forEach((item) => {
      if (item.label.toLowerCase().includes(q)) {
        matches.push({ key: `chk-${item.id}`, label: item.label, hint: `체크리스트 · ${item.group}`, page: 'checklist' })
      }
    })
    handovers.forEach((item) => {
      if (item.title.toLowerCase().includes(q) || item.detail.toLowerCase().includes(q)) {
        matches.push({ key: `ho-${item.id}`, label: item.title, hint: '인수인계', page: 'handover' })
      }
    })
    groupOrders.forEach((order) => {
      if (order.customer.toLowerCase().includes(q) || order.itemsSummary.toLowerCase().includes(q)) {
        matches.push({ key: `go-${order.id}`, label: order.customer, hint: `단체 주문 · ${order.itemsSummary}`, page: 'grouporders' })
      }
    })
    return matches.slice(0, 8)
  }, [query, employees, checklist, handovers, groupOrders])

  return (
    <div className="search">
      <Search size={18} />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="직원, 업무, 주문 검색" />
      {query.trim() && (
        <div className="search-dropdown">
          {results.length === 0 && <p className="search-empty">검색 결과가 없습니다.</p>}
          {results.map((result) => (
            <button key={result.key} className="search-result" onClick={() => { onNavigate(result.page); setQuery('') }}>
              <strong>{result.label}</strong><span>{result.hint}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
