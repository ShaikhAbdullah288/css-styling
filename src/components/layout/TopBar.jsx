import React, { useState } from 'react'
import { Play, Pause, RotateCcw, Copy, Download, FileJson, Wand2, Undo, Redo } from 'lucide-react'
import { useAnimationStore } from '../../store/animationStore'
import { generateCSS } from '../../utils/cssGenerator'
import { copyToClipboard, downloadCSS, downloadJSON } from '../../utils/exporters'
import { toast } from 'sonner'

export default function TopBar() {
  const store = useAnimationStore()
  const [showExport, setShowExport] = useState(false)

  const handleCopy = async () => {
    await copyToClipboard(generateCSS(store))
    toast.success('CSS copied to clipboard!')
    setShowExport(false)
  }

  const handleDownloadCSS = () => {
    downloadCSS(store)
    toast.success('CSS file downloaded!')
    setShowExport(false)
  }

  const handleDownloadJSON = () => {
    downloadJSON(store)
    toast.success('JSON exported!')
    setShowExport(false)
  }

  return (
    <header style={{
      height: '48px',
      background: 'var(--bg-panel)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: '8px',
      flexShrink: 0,
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '12px' }}>
        <div style={{
          width: '26px', height: '26px', background: 'var(--accent)', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Wand2 size={14} color="#000" />
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15px', letterSpacing: '-0.3px', color: 'var(--text-primary)' }}>
          CSS Studio
        </span>
      </div>

      <Divider />

      {/* Playback */}
      <button
        onClick={() => store.togglePlay()}
        style={btnStyle(store.isPlaying ? '#1a2e1a' : undefined, store.isPlaying ? 'var(--accent)' : undefined)}
        title={store.isPlaying ? 'Pause' : 'Play'}
      >
        {store.isPlaying ? <Pause size={13} /> : <Play size={13} />}
        {store.isPlaying ? 'Pause' : 'Play'}
      </button>

      <button onClick={() => store.reset()} style={btnStyle()} title="Reset">
        <RotateCcw size={13} /> Reset
      </button>

      <Divider />

      {/* Speed */}
      <span style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Speed</span>
      {[0.25, 0.5, 1, 2].map((s) => (
        <button
          key={s}
          onClick={() => store.setPlaybackSpeed(s)}
          style={btnStyle(
            store.playbackSpeed === s ? 'var(--bg-elevated)' : undefined,
            store.playbackSpeed === s ? 'var(--accent)' : undefined,
            store.playbackSpeed === s ? 'var(--accent-border)' : undefined,
          )}
        >
          {s}×
        </button>
      ))}

      <Divider />

      {/* Animation name */}
      <input
        type="text"
        value={store.animationName}
        onChange={(e) => store.setAnimationName(e.target.value)}
        style={{
          background: 'var(--bg-elevated)', border: '1px solid var(--border)',
          color: 'var(--text-primary)', borderRadius: 'var(--radius-md)',
          padding: '4px 10px', fontSize: '12px', fontFamily: 'var(--font-mono)',
          width: '140px', outline: 'none',
        }}
        placeholder="animationName"
        title="Animation name"
      />

      <Divider />

      {/* Undo / Redo */}
      <button onClick={() => store.undo()} style={btnStyle()} title="Undo (Ctrl+Z)">
        <Undo size={13} />
      </button>
      <button onClick={() => store.redo()} style={btnStyle()} title="Redo (Ctrl+Y)">
        <Redo size={13} />
      </button>

      <div style={{ flex: 1 }} />

      {/* Export */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowExport((p) => !p)}
          style={btnStyle('#1a2214', 'var(--accent)', 'var(--accent-border)')}
        >
          <Download size={13} /> Export
        </button>
        {showExport && (
          <div style={{
            position: 'absolute', top: '36px', right: 0,
            background: 'var(--bg-panel2)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '6px', minWidth: '160px',
            zIndex: 100, display: 'flex', flexDirection: 'column', gap: '2px',
          }}>
            <DropItem icon={<Copy size={13} />} label="Copy CSS" onClick={handleCopy} />
            <DropItem icon={<Download size={13} />} label="Download .css" onClick={handleDownloadCSS} />
            <DropItem icon={<FileJson size={13} />} label="Export .json" onClick={handleDownloadJSON} />
          </div>
        )}
      </div>
    </header>
  )
}

function Divider() {
  return <div style={{ width: '1px', height: '20px', background: 'var(--border)', margin: '0 2px' }} />
}

function btnStyle(bg, color, borderColor) {
  return {
    display: 'flex', alignItems: 'center', gap: '5px',
    background: bg || 'transparent',
    border: `1px solid ${borderColor || 'var(--border)'}`,
    color: color || 'var(--text-secondary)',
    borderRadius: 'var(--radius-md)',
    padding: '4px 10px', fontSize: '12px',
    cursor: 'pointer', whiteSpace: 'nowrap',
    fontFamily: 'var(--font-body)',
    transition: 'border-color 0.15s, color 0.15s',
  }
}

function DropItem({ icon, label, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: hover ? 'var(--bg-hover)' : 'transparent',
        border: 'none', color: 'var(--text-primary)',
        borderRadius: 'var(--radius-md)', padding: '7px 10px',
        fontSize: '12px', cursor: 'pointer', width: '100%',
        textAlign: 'left', fontFamily: 'var(--font-body)',
      }}
    >
      {icon} {label}
    </button>
  )
}
