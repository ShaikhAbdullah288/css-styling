import React, { useRef } from 'react'
import { Grid, Grid2x2 } from 'lucide-react'
import { useAnimationStore } from '../../store/animationStore'
import { useAnimation } from '../../hooks/useAnimation'

function getShapeStyle(shape, size) {
  const base = { width: `${size}px`, height: `${size}px` }
  switch (shape) {
    case 'circle':
      return { width: `${size}px`, height: `${size}px`, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }
      case 'diamond':
      return { width: `${size}px`, height: `${size}px`, transform: 'rotate(45deg)', overflow: 'hidden', flexShrink: 0 }
    case 'triangle':
      return {
        width: 0, height: 0,
        borderLeft: `${size / 2}px solid transparent`,
        borderRight: `${size / 2}px solid transparent`,
        borderBottom: `${size}px solid currentColor`,
        background: 'transparent',
      }
    case 'star':
      return { ...base, clipPath: 'polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)' }
    default:
      return base
  }
}

export default function Canvas() {
  useAnimation() // injects live CSS

  const { shape, elementSize, showGrid, setShowGrid, canvasBg, setCanvasBg } = useAnimationStore()

  const shapeStyle = getShapeStyle(shape, elementSize)
  const isTriangle = shape === 'triangle'

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: canvasBg, overflow: 'hidden' }}>
      {/* Grid overlay */}
      {showGrid && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />
      )}

      {/* Crosshair center */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: '1px', height: '100%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'absolute', width: '100%', height: '1px', background: 'rgba(255,255,255,0.04)' }} />
      </div>

      {/* Animated element */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {isTriangle ? (
          <div
            id="preview-element"
            style={{
              width: 0, height: 0,
              borderLeft: `${elementSize / 2}px solid transparent`,
              borderRight: `${elementSize / 2}px solid transparent`,
              borderBottom: `${elementSize}px solid #4ade80`,
            }}
          />
        ) : (
          <div
            id="preview-element"
            style={{
              ...shapeStyle,
              background: 'linear-gradient(135deg, #4ade80, #22d3ee)',
            }}
          />
        )}
      </div>

      {/* Controls overlay */}
      <div style={{
        position: 'absolute', bottom: '10px', right: '10px',
        display: 'flex', gap: '6px', alignItems: 'center',
      }}>
        {/* Background color */}
        <label style={{ position: 'relative', cursor: 'pointer' }} title="Canvas background">
          <input
            type="color"
            value={canvasBg}
            onChange={(e) => setCanvasBg(e.target.value)}
            style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
          />
          <div style={{
            width: '26px', height: '26px', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            background: canvasBg, cursor: 'pointer',
          }} />
        </label>

        {/* Grid toggle */}
        <button
          onClick={() => setShowGrid(!showGrid)}
          title={showGrid ? 'Hide grid' : 'Show grid'}
          style={{
            width: '26px', height: '26px', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            background: showGrid ? 'var(--accent-dim)' : 'var(--bg-panel)',
            color: showGrid ? 'var(--accent)' : 'var(--text-muted)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {showGrid ? <Grid size={13} /> : <Grid2x2   size={13} />}
        </button>
      </div>

      {/* Size control */}
      <div style={{
        position: 'absolute', bottom: '10px', left: '10px',
        display: 'flex', alignItems: 'center', gap: '6px',
      }}>
        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Size</span>
        <SizeSlider />
      </div>
    </div>
  )
}

function SizeSlider() {
  const { elementSize, setElementSize } = useAnimationStore()
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <input
        type="range" min="30" max="160" value={elementSize}
        onChange={(e) => setElementSize(e.target.value)}
        style={{ width: '70px' }}
      />
      <span style={{ fontSize: '10px', color: 'var(--text-muted)', minWidth: '28px', fontFamily: 'var(--font-mono)' }}>
        {elementSize}px
      </span>
    </div>
  )
}
