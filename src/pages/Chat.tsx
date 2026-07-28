import { useState } from 'react'
import type { FormEvent } from 'react'
import { MessageSquareText, Send } from 'lucide-react'
import type { AppUser, ChatMessage } from '../data/mockData'
import { nowLabel } from '../lib/date'

export default function Chat({
  currentUser,
  messages,
  upsertMessage,
}: {
  currentUser: AppUser
  messages: ChatMessage[]
  upsertMessage: (message: ChatMessage) => void
}) {
  const [text, setText] = useState('')
  const [room, setRoom] = useState<ChatMessage['room']>('전체 매장')
  const roomMessages = messages.filter((message) => message.room === room)

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    upsertMessage({ id: Date.now(), room, author: currentUser.name, role: currentUser.title, text: trimmed, time: nowLabel(), mine: true })
    setText('')
  }

  return (
    <section className="chat-layout">
      <div className="panel chat-panel">
        <div className="panel-header"><div><p className="eyebrow">STORE CHAT</p><h2>{room}</h2></div><span className="count-badge">실시간 동기화</span></div>
        <div className="chat-stream">
          {roomMessages.map((message) => (
            <article className={message.author === currentUser.name ? 'chat-message mine' : 'chat-message'} key={message.id}>
              {message.author !== currentUser.name && <div className="chat-avatar">{message.author.slice(0, 1)}</div>}
              <div className="chat-bubble">
                <div className="chat-meta"><strong>{message.author}</strong><span>{message.role} · {message.time}</span></div>
                {message.notice && <span className="chat-notice">공지</span>}
                <p>{message.text}</p>
              </div>
            </article>
          ))}
        </div>
        <form className="chat-compose" onSubmit={sendMessage}>
          <input value={text} onChange={(event) => setText(event.target.value)} placeholder="매장 직원에게 보낼 메시지 입력" />
          <button type="submit" aria-label="메시지 보내기"><Send size={19} /></button>
        </form>
      </div>

      <div className="panel chat-side">
        <p className="eyebrow">ROOMS</p>
        {(['전체 매장', '단체 주문', '오픈·마감'] as const).map((item) => (
          <button key={item} className={room === item ? 'room active' : 'room'} onClick={() => setRoom(item)}>
            <MessageSquareText size={18} /><span>{item}</span><strong>{messages.filter((message) => message.room === item).length}</strong>
          </button>
        ))}
        <div className="chat-rule"><strong>실시간 공유</strong><span>Supabase Realtime으로 연결된 모든 직원 화면에 즉시 반영됩니다.</span></div>
      </div>
    </section>
  )
}
