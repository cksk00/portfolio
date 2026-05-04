'use client'

import { useRef, useState } from 'react'

interface UploadZoneProps {
  height?: number
  placeholderText?: string
}

export default function UploadZone({ height = 188, placeholderText = 'click to upload\nyour image' }: UploadZoneProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
  }

  return (
    <div
      className="upload-zone"
      style={{ height }}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFile}
      />

      {preview ? (
        <img src={preview} alt="uploaded" className="upload-preview" />
      ) : (
        <div className="upload-hint">
          <span className="icon">⊞</span>
          <span style={{ whiteSpace: 'pre-line' }}>{placeholderText}</span>
        </div>
      )}

      <button
        className="change-btn"
        onClick={e => { e.stopPropagation(); inputRef.current?.click() }}
      >
        change
      </button>
    </div>
  )
}
