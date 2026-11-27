import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { answerShopQuestion } from '@ohoney/shared/chat.js'
import { whatsappLink } from '../content/site.js'
import './ShopAssistant.css'

const starters = ['Help me choose a honey', 'What does delivery cost?', 'How should I store honey?', 'How can I track my order?']
const greeting = { role: 'assistant', content: 'Hello! I can answer common questions about our honey, delivery and ordering. Pick a question or type one below.' }

export default function ShopAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([greeting])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const launcherRef = useRef(null)
  const endRef = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { if (open) inputRef.current?.focus() }, [open])
  useEffect(() => { if (open) endRef.current?.scrollIntoView({ block: 'nearest' }) }, [messages, open])
  if (pathname.startsWith('/checkout')) return null

  function send(value) {
    const content = value.trim()
    if (!content) return
    setMessages((current) => [...current, { role: 'user', content }, { role: 'assistant', content: answerShopQuestion(content) }])
    setInput('')
    inputRef.current?.focus()
  }
  function close() { setOpen(false); launcherRef.current?.focus() }

  return (
    <aside className="assistant" aria-label="Shop assistant">
      {open && (
        <section className="assistant__panel" aria-label="Chat with ohoney" onKeyDown={(e) => { if (e.key === 'Escape') close() }}>
          <header className="assistant__header">
            <span className="assistant__avatar" aria-hidden="true">✳</span>
            <div><h2>Ask ohoney</h2><p>Quick answers to common questions</p></div>
            <button type="button" className="assistant__close" onClick={close} aria-label="Close chat">×</button>
          </header>
          <div className="assistant__messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((message, i) => <p key={i} className={`assistant__bubble assistant__bubble--${message.role}`}>{message.content}</p>)}
            {messages.length === 1 && <div className="assistant__suggestions">{starters.map((text) => <button type="button" key={text} onClick={() => send(text)}>{text} ↗</button>)}</div>}
            <div ref={endRef} />
          </div>
          <div className="assistant__footer">
            <form onSubmit={(e) => { e.preventDefault(); send(input) }}>
              <label htmlFor="assistant-message" className="visually-hidden">Your question</label>
              <input ref={inputRef} id="assistant-message" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about honey, delivery…" maxLength={1000} />
              <button type="submit" disabled={!input.trim()} aria-label="Send message">↑</button>
            </form>
            <p>This guide answers common questions. Need more help? <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Talk to our team ↗</a></p>
          </div>
        </section>
      )}
      <button ref={launcherRef} type="button" className="assistant__launcher" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close chat' : 'Open shop assistant'}>
        <span aria-hidden="true">✳</span><span>{open ? 'Close' : 'Ask ohoney'}</span>
      </button>
    </aside>
  )
}
