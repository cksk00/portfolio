'use client'

import { useState, useRef } from 'react'
import PlayerBar from '@/components/PlayerBar'
import UploadZone from '@/components/UploadZone'
import ProjectCard, { Project } from '@/components/ProjectCard'
import Guestbook from '@/components/Guestbook'

// ── 초기 데이터 ─────────────────────────────────
const INITIAL_PROJECTS: Project[] = [
  { title: 'BlindCube',    desc: '5×5×5 3D 오목 with\nzero-knowledge proof', tags: ['three.js', 'circom', 'zkp'],    github: '#', demo: '#' },
  { title: 'Portfolio v2', desc: 'retro pixel ui +\nneocities aesthetic',    tags: ['next.js', 'aws'],               github: '#', demo: '#' },
  { title: '???',          desc: 'coming soon...\n[ENCRYPTED]',              tags: ['???'],                          github: '#', demo: '#' },
  { title: '???',          desc: 'coming soon...\n[ENCRYPTED]',              tags: ['???'],                          github: '#', demo: '#' },
]

const SKILLS = [
  { name: 'frontend',  pct: 90 },
  { name: 'three.js',  pct: 78 },
  { name: 'zkp/circom',pct: 65 },
  { name: 'blockchain',pct: 55 },
  { name: 'devops/aws',pct: 48 },
]

const TIMELINE = [
  { year: '2026', text: 'BlindCube 개발 중',    tag: 'side project' },
  { year: '2025', text: '포트폴리오 v2 제작',   tag: 'personal' },
  { year: '2024', text: 'ZKP 공부 시작',        tag: 'study' },
  { year: '2023', text: 'React / Three.js 입문', tag: 'study' },
]

const CURRENTLY = [
  { icon: '▶',  label: 'playing',   text: 'blindcube prototype' },
  { icon: '📖', label: 'reading',   text: 'ZKP 논문 읽는 중' },
  { icon: '🎵', label: 'listening', text: 'lo-fi hip hop' },
  { icon: '☕', label: 'drinking',  text: '아이스 아메리카노' },
]

const STATS = [
  { num: '238', label: 'commits' },
  { num: '4',   label: 'projects' },
  { num: '2',   label: 'blog posts' },
  { num: '∞',   label: 'coffees' },
]

export default function Home() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS)
  const [counter,  setCounter]  = useState('004821')
  const [activeTab, setActiveTab] = useState(0)

  // 썸네일 refs
  const thumbRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]
  const [thumbs, setThumbs] = useState<(string|null)[]>([null, null, null])

  const handleThumb = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    const next = [...thumbs]; next[i] = URL.createObjectURL(file)
    setThumbs(next)
  }

  return (
    <main style={{ background: '#a0a0a0', minHeight: '100vh', padding: 14 }}>
      <div className="os-window">

        {/* 플레이어 바 */}
        <PlayerBar />

        {/* 탭 */}
        <div className="tab-bar">
          {['Home', 'Projects', 'Career'].map((t, i) => (
            <div key={t} className={`tab${activeTab === i ? ' active' : ''}`} onClick={() => setActiveTab(i)}>{t}</div>
          ))}
        </div>

        <div className="tab-content">
          <div style={{ fontSize: 10, color: '#888', fontFamily: 'var(--mono)', textAlign: 'right', marginBottom: 4 }}>
            ✎ 텍스트 클릭하면 수정 · 이미지 클릭하면 업로드
          </div>

          {/* ── 상단 3열 ── */}
          <div className="layout-top">

            {/* 왼쪽 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <UploadZone />

              <div className="panel" style={{ background: '#d8d8d8', border: '1px solid #777', borderRight: '1px solid #e8e8e8', borderBottom: '1px solid #e8e8e8', fontSize: 11, padding: '4px 8px', display: 'flex', justifyContent: 'space-between', cursor: 'pointer', fontFamily: 'var(--mono)', color: '#333' }}>
                <span>About Me</span><span>∨</span>
              </div>

              <div className="panel">
                <table className="info-table">
                  {[['name','zombie'], ['role','frontend dev'], ['stack','next.js'], ['location','KR 🇰🇷'], ['status','💻 coding']].map(([k, v]) => (
                    <tr key={k}>
                      <td>{k}</td>
                      <td contentEditable suppressContentEditableWarning>{v}</td>
                    </tr>
                  ))}
                </table>
              </div>

              {/* 썸네일 */}
              <div className="tr" style={{ display: 'flex', gap: 4 }}>
                {[0,1,2].map(i => (
                  <div key={i} className="thumb" onClick={() => thumbRefs[i].current?.click()}>
                    <input ref={thumbRefs[i]} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleThumb(i, e)} />
                    {thumbs[i] ? <img src={thumbs[i]!} alt={`thumb-${i}`} /> : <span>proj {i+1}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* 중앙 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div className="panel">
                <div className="panel-title">Notes.txt</div>
                <div className="txt-box" contentEditable suppressContentEditableWarning>
                  <span style={{ color: '#444', textDecoration: 'underline' }}>zombie-dev.vercel.app</span>
                  {'\n'}frontend dev · zkp engineer{'\n'}BlindCube 만드는 중. 5×5×5{'\n'}3D 오목 + zero-knowledge proof.
                </div>
                <div style={{ display: 'flex', gap: 5, padding: '6px 8px' }}>
                  <a href="#" className="win-btn">github</a>
                  <a href="#" className="win-btn">tistory</a>
                  <a href="#" className="win-btn">contact</a>
                </div>
              </div>

              <div className="panel">
                <div className="panel-title">Interests.txt</div>
                <div className="txt-box" contentEditable suppressContentEditableWarning>
                  zkp / circom / snarkjs{'\n'}three.js / creative coding{'\n'}pixel art / retro ui design{'\n'}game dev / 알고리즘
                </div>
                <div style={{ fontSize: 10, color: '#888', textAlign: 'right', padding: '3px 8px', fontFamily: 'var(--mono)' }}>updated 2026.05 (´-`)</div>
              </div>

              <div className="panel">
                <div className="panel-title">skills.dat</div>
                {SKILLS.map(s => (
                  <div key={s.name} className="skill-row">
                    <span className="skill-name">{s.name}</span>
                    <div className="skill-bar"><div className="skill-fill" style={{ width: `${s.pct}%` }} /></div>
                    <span className="skill-pct">{s.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 오른쪽 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div className="panel">
                <div className="panel-title">ascii.txt</div>
                <div className="ascii-box" contentEditable suppressContentEditableWarning>{` /\\_____/\\\n(  -- --  )\n )  ZKP  (\n(__loaf__)`}</div>
              </div>
              {[
                { bg: '#111', color: '#ccc', border: '#444', text: '♦ NEXT.JS ♦' },
                { bg: '#222', color: '#aaa', border: '#555', text: '♦ ZKP ON ♦' },
                { bg: '#333', color: '#888', border: '#666', text: '♦ PIXEL ♦' },
              ].map(b => (
                <div key={b.text} className="badge" style={{ background: b.bg, color: b.color, borderColor: b.border }} contentEditable suppressContentEditableWarning>{b.text}</div>
              ))}
              <div className="panel">
                <div className="panel-title">now playing</div>
                <div style={{ padding: '7px 9px' }}>
                  <div style={{ fontSize: 11, color: '#444', fontFamily: 'var(--mono)', marginBottom: 5 }} contentEditable suppressContentEditableWarning>blindcube_ost.mp3</div>
                  <div style={{ height: 6, background: '#333', position: 'relative' }}>
                    <div style={{ height: '100%', width: '62%', background: '#888' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: '#777', fontFamily: 'var(--mono)', marginTop: 3 }}>
                    <span>1:24</span><span>2:17</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div className="visitor-counter">{counter}</div>
                <span style={{ fontSize: 10, color: '#777', fontFamily: 'var(--mono)' }}>visitors</span>
                <button
                  className="win-btn win-btn-dark"
                  onClick={() => { const v = prompt('방문자 수:', counter); if (v) setCounter(v.padStart(6,'0').slice(0,6)) }}
                  style={{ fontSize: 9, padding: '2px 6px' }}
                >edit</button>
              </div>
            </div>
          </div>

          {/* ── 프로젝트 ── */}
          <div className="section-divider">
            <div className="div-line" /><span className="div-label">// projects</span><div className="div-line" />
          </div>
          <div className="layout-proj">
            {projects.map((p, i) => (
              <ProjectCard key={i} index={i} project={p} onChange={updated => {
                const next = [...projects]; next[i] = updated; setProjects(next)
              }} />
            ))}
          </div>

          {/* ── 하단 ── */}
          <div className="section-divider">
            <div className="div-line" /><span className="div-label">// more</span><div className="div-line" />
          </div>
          <div className="layout-bottom">

            {/* career */}
            <div className="panel">
              <div className="panel-title">career.log</div>
              {TIMELINE.map((t, i) => (
                <div key={i} className="timeline-item">
                  <div className="tl-dot" />
                  <div>
                    <div className="tl-year">{t.year}</div>
                    <div className="tl-text" contentEditable suppressContentEditableWarning>
                      {t.text}<br /><span className="tl-tag">{t.tag}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* currently */}
            <div className="panel">
              <div className="panel-title">currently.txt</div>
              {CURRENTLY.map((c, i) => (
                <div key={i} className="now-row">
                  <span className="now-icon">{c.icon}</span>
                  <div>
                    <div className="now-label">{c.label}</div>
                    <div className="now-text" contentEditable suppressContentEditableWarning>{c.text}</div>
                  </div>
                </div>
              ))}
              <div className="stat-grid">
                {STATS.map(s => (
                  <div key={s.label} className="stat-card">
                    <span className="stat-num">{s.num}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 방명록 */}
            <Guestbook />

            {/* 배지 + 링크 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="panel">
                <div className="panel-title">88x31.txt</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, padding: 6 }}>
                  {[
                    { bg: '#111', color: '#ccc', border: '#555', text: 'NEXT.JS\nPOWERED' },
                    { bg: '#0a1a0a', color: '#585', border: '#2a4a2a', text: 'ZKP\nENABLED' },
                    { bg: '#1a1a1a', color: '#aaa', border: '#444', text: 'PIXEL\nFOREVER' },
                    { bg: '#0a0a1a', color: '#88a', border: '#334', text: 'MADE\nWITH ♡' },
                    { bg: '#1a0a0a', color: '#a88', border: '#433', text: 'NO AI\nSLOP' },
                    { bg: '#111',   color: '#999', border: '#444', text: 'BEST\n1280×800' },
                  ].map((b, i) => (
                    <div key={i} className="badge88" style={{ background: b.bg, color: b.color, borderColor: b.border }}>
                      {b.text.split('\n').map((line, j) => <span key={j} style={{ display: 'block' }}>{line}</span>)}
                    </div>
                  ))}
                </div>
              </div>
              <div className="panel">
                <div className="panel-title">links.txt</div>
                <div style={{ padding: '6px 9px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {[
                    ['github.com/zombie', '#'],
                    ['zombie.tistory.com', '#'],
                    ['twitter @zombie_dev', '#'],
                    ['email here', 'mailto:'],
                  ].map(([label, href], i) => (
                    <a key={i} href={href} style={{ fontSize: 11, color: '#444', fontFamily: 'var(--mono)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
                      <span>→</span>
                      <span contentEditable suppressContentEditableWarning onClick={e => e.preventDefault()}>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>{/* layout-bottom */}

          {/* 상태바 */}
          <div className="status-bar">
            <span className="status-seg" contentEditable suppressContentEditableWarning>zombie_dev</span>
            <span className="status-seg" contentEditable suppressContentEditableWarning>NEXT.JS + AWS</span>
            <span className="status-seg" contentEditable suppressContentEditableWarning>(´-`) ready</span>
            <span style={{ marginLeft: 'auto', color: '#888' }}>© 2026 zombie_dev</span>
          </div>

        </div>{/* tab-content */}
      </div>{/* os-window */}
    </main>
  )
}
