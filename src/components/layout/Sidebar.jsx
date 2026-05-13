import React, { useState } from 'react'
import { useAnimationStore } from '../../store/animationStore'
import { PRESETS } from '../../utils/presets'

const CATEGORIES = ['all', 'motion', 'rotation', 'scale', 'opacity', 'transform']

const CATEGORY_COLORS = {
  motion: '#38bdf8', rotation: '#a78bfa', scale: '#4ade80',
  opacity: '#f9a8d4', transform: '#fb923c', all: '#888',
}

export default function Sidebar() {
  const { activePreset, loadPreset } = useAnimationStore()
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = PRESETS.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  )

  return (
    <aside style={{
      background: 'var(--bg-panel)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '12px 12px 8px', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Presets
        </p>
        {/* Category filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '2px 8px', fontSize: '10px', borderRadius: '20px',
                border: `1px solid ${activeCategory === cat ? CATEGORY_COLORS[cat] : 'var(--border)'}`,
                background: activeCategory === cat ? `${CATEGORY_COLORS[cat]}18` : 'transparent',
                color: activeCategory === cat ? CATEGORY_COLORS[cat] : 'var(--text-muted)',
                cursor: 'pointer', fontFamily: 'var(--font-body)',
                textTransform: 'capitalize',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Preset grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          {filtered.map((preset) => {
            const isActive = activePreset === preset.name
            const color = CATEGORY_COLORS[preset.category] || 'var(--accent)'
            return (
              <button
                key={preset.name}
                onClick={() => loadPreset(preset.name)}
                style={{
                  background: isActive ? `${color}14` : 'var(--bg-panel2)',
                  border: `1px solid ${isActive ? color : 'var(--border)'}`,
                  borderRadius: 'var(--radius-md)',
                  padding: '10px 8px',
                  cursor: 'pointer',
                  textAlign: 'center',
                  color: isActive ? color : 'var(--text-secondary)',
                  fontSize: '11px', fontWeight: 500,
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.15s',
                  position: 'relative',
                }}
              >
                {isActive && (
                  <div style={{
                    position: 'absolute', top: '4px', right: '4px',
                    width: '5px', height: '5px', borderRadius: '50%', background: color,
                  }} />
                )}
                {preset.name}
                <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {(preset.duration / 1000).toFixed(1)}s
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Shape selector */}
      <ShapeSelector />
    </aside>
  )
}

const SHAPES = [
  { id: 'rect', label: 'Rect' },
  { id: 'circle', label: 'Circle' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'star', label: 'Star' },
]

function ShapeSelector() {
  const { shape, setShape } = useAnimationStore()
  return (
    <div style={{ padding: '10px 12px', borderTop: '1px solid var(--border)' }}>
      <p style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
        Shape
      </p>
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
        {SHAPES.map((s) => (
          <button
            key={s.id}
            onClick={() => setShape(s.id)}
            style={{
              flex: '1', minWidth: '44px', padding: '6px 4px',
              background: shape === s.id ? 'var(--accent-dim)' : 'var(--bg-elevated)',
              border: `1px solid ${shape === s.id ? 'var(--accent-border)' : 'var(--border)'}`,
              borderRadius: 'var(--radius-md)',
              color: shape === s.id ? 'var(--accent)' : 'var(--text-muted)',
              fontSize: '10px', cursor: 'pointer', fontFamily: 'var(--font-body)',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
