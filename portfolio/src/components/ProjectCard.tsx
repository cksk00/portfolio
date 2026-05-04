'use client'

import { useRef, useState } from 'react'

export interface Project {
  title: string
  desc: string
  tags: string[]
  github?: string
  demo?: string
}

interface ProjectCardProps {
  index: number
  project: Project
  onChange: (updated: Project) => void
}

export default function ProjectCard({ index, project, onChange }: ProjectCardProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImgSrc(URL.createObjectURL(file))
  }

  return (
    <div className="proj-card">
      <div className="panel-title">project_{String(index + 1).padStart(2, '0')}.exe</div>

      <div className="proj-img" onClick={() => inputRef.current?.click()}>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFile}
        />
        {imgSrc
          ? <img src={imgSrc} alt={project.title} />
          : <span>[ click to upload ]</span>
        }
      </div>

      <div className="proj-body">
        <div
          className="proj-title"
          contentEditable
          suppressContentEditableWarning
          onBlur={e => onChange({ ...project, title: e.currentTarget.textContent || '' })}
        >
          {project.title}
        </div>
        <div
          className="proj-desc"
          contentEditable
          suppressContentEditableWarning
          onBlur={e => onChange({ ...project, desc: e.currentTarget.textContent || '' })}
          style={{ whiteSpace: 'pre-line' }}
        >
          {project.desc}
        </div>
        <div className="proj-tags">
          {project.tags.map((tag, i) => (
            <span key={i} className="proj-tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="proj-foot">
        <a href={project.github || '#'} className="proj-link" target="_blank" rel="noreferrer">github</a>
        <a href={project.demo    || '#'} className="proj-link" target="_blank" rel="noreferrer">demo</a>
      </div>
    </div>
  )
}
