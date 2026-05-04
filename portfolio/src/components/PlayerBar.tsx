'use client'

import { useState, useRef } from 'react'

export default function PlayerBar() {
  const [editing, setEditing]   = useState(false)
  const [marquee, setMarquee]   = useState("zombie_dev's portfolio · frontend / zkp / creative · welcome ♪")
  const [kaomoji, setKaomoji]   = useState("(´∇｀)♬")
  const mqRef  = useRef<HTMLInputElement>(null)

  const toggleEdit = () => {
    if (!editing) {
      setEditing(true)
      setTimeout(() => mqRef.current?.focus(), 50)
    } else {
      setEditing(false)
    }
  }

  return (
    <div className="player-bar">
      <span style={{ color: '#888', fontSize: 16 }}>▶</span>

      <div className="marquee-wrap">
        {editing ? (
          <input
            ref={mqRef}
            className="marquee-input"
            style={{ display: 'inline-block' }}
            value={marquee}
            onChange={e => setMarquee(e.target.value)}
          />
        ) : (
          <span className="marquee-text">{marquee}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
        )}
      </div>

      {editing ? (
        <input
          className="kaomoji-input"
          style={{ display: 'inline-block' }}
          value={kaomoji}
          onChange={e => setKaomoji(e.target.value)}
          maxLength={14}
        />
      ) : (
        <span style={{ color: '#555', fontSize: 13, flexShrink: 0 }}>{kaomoji}</span>
      )}

      <button className="edit-badge" onClick={toggleEdit}>
        {editing ? 'done' : 'edit'}
      </button>
    </div>
  )
}
