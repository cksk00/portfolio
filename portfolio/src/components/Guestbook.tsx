'use client'

import { useState } from 'react'

interface GuestEntry { name: string; message: string }

const INITIAL: GuestEntry[] = [
  { name: 'anon',      message: '포폴 진짜 쩐다 ㄷㄷ' },
  { name: 'dev_k',     message: 'zkp 개신기하다' },
  { name: 'pixel_fan', message: '이 감성 ♡ 최고' },
  { name: 'visitor01', message: 'blindcube 언제나와요' },
]

export default function Guestbook() {
  const [entries, setEntries] = useState<GuestEntry[]>(INITIAL)
  const [name, setName]       = useState('')
  const [msg, setMsg]         = useState('')

  const add = () => {
    if (!msg.trim()) return
    setEntries(prev => [...prev, { name: name || 'anon', message: msg.trim() }])
    setName('')
    setMsg('')
  }

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="panel-title">guestbook.txt</div>
      <div style={{ padding: '6px', display: 'flex', flexDirection: 'column', gap: 3, flex: 1 }}>
        {entries.map((e, i) => (
          <div key={i} className="gb-entry">
            <span className="gb-name">{e.name} :</span> {e.message}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
          <input
            className="gb-input"
            style={{ width: 75 }}
            placeholder="name"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && add()}
          />
          <input
            className="gb-input"
            placeholder="leave a message.."
            value={msg}
            onChange={e => setMsg(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && add()}
          />
          <button
            className="win-btn"
            onClick={add}
            style={{ padding: '2px 8px', fontSize: 10, whiteSpace: 'nowrap' }}
          >
            ok
          </button>
        </div>
      </div>
    </div>
  )
}
