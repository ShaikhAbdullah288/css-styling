import React, { useRef, useState, useEffect, useCallback } from 'react'
import { Play, Pause, RotateCcw, Plus, Trash2 } from 'lucide-react'
import { useAnimationStore } from '../../store/animationStore'

export default function Timeline() {
  const {
    keyframes, activeKeyframeId, isPlaying, duration, currentTime,
    togglePlay, reset, addKeyframe, removeKeyframe,
    setActiveKeyframe, updateKeyframeOffset, setCurrentTime,
    playbackSpeed,
  } = useAnimationStore()

  const trackRef = useRef(null)
  const playheadRef = useRef(null)
  const animFrameRef = useRef(null)
  const startTimeRef = useRef(null)
  const pausedAtRef = useRef(0)

  // Animate playhead
  useEffect(() => {
    if (!isPlaying) {
      cancelAnimationFrame(animFrameRef.current)
      return
    }
    const tick = (ts) => {
      if (!startTimeRef.current) startTimeRef.current = ts - pausedAtRef.current
      const elapsed = (ts - startTimeRef.current) * playbackSpeed
      const looped = elapsed % duration
      pausedAtRef.current = looped
      setCurrentTime(looped)
      animFrameRef.current = requestAnimationFrame(tick)
    }
    animFrameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animFrameRef.current)
  }, [isPlaying, duration, playbackSpeed])

  useEffect(() => {
    if (!isPlaying) {
      startTimeRef.current = null
      pausedAtRef.current = currentTime
    }
  }, [isPlaying])

  // Click on track to add keyframe
  const handleTrackClick = useCallback((e) => {
    if (e.target.classList.contains('kf-handle')) return
    const rect = trackRef.current.getBoundingClientRect()
    const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100)
    const clamped = Math.max(1, Math.min(99, pct))
    const exists = keyframes.find((k) => Math.abs(k.offset - clamped) < 2)
    if (!exists) addKeyframe(clamped)
  }, [keyframes, addKeyframe])

  // Drag keyframe handle
  const handleDragStart = useCallback((e, id) => {
    e.preventDefault()
    setActiveKeyframe(id)
    const track = trackRef.current
    const onMove = (mv) => {
      const rect = track.getBoundingClientRect()
      const pct = Math.round(((mv.clientX - rect.left) / rect.width) * 100)
      updateKeyframeOffset(id, Math.max(0, Math.min(100, pct)))
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [setActiveKeyframe, updateKeyframeOffset])

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0
  const activeKF = keyframes.find((k) => k.id === activeKeyframeId)

  const sorted = [...keyframes].sort((a, b) => a.offset - b.offset)

  return (
    <div style={{
      background: 'var(--bg-panel)',
      borderTop: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100%', flexShrink: 0,
    }}>
      {/* Play controls row */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '8px 12px', borderBottom: '1px solid var(--border)',
      }}>
        <button
          onClick={togglePlay}
          style={{
            width: '30px', height: '30px', borderRadius: '50%',
            background: 'var(--accent)', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={13} color="#000" /> : <Play size={13} color="#000" />}
        </button>

        <button
          onClick={reset}
          style={{ ...iconBtn }}
          title="Reset"
        >
          <RotateCcw size={13} />
        </button>

        {/* Time display */}
        <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', minWidth: '60px' }}>
          {(currentTime / 1000).toFixed(2)}s / {(duration / 1000).toFixed(1)}s
        </div>

        {/* Active KF indicator */}
        {activeKF && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            marginLeft: '4px', padding: '3px 10px',
            background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent2)' }} />
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              {activeKF.offset}%
            </span>
          </div>
        )}

        <div style={{ flex: 1 }} />

        {/* Add keyframe */}
        <button
          onClick={() => addKeyframe(Math.round(progressPct) || 50)}
          style={{ ...iconBtn, gap: '5px', padding: '4px 10px', fontSize: '11px' }}
          title="Add keyframe at current time"
        >
          <Plus size={12} /> Add KF
        </button>

        {/* Remove active */}
        {activeKF && keyframes.length > 2 && (
          <button
            onClick={() => removeKeyframe(activeKeyframeId)}
            style={{ ...iconBtn, color: '#ef4444', borderColor: '#3a1c1c' }}
            title="Remove selected keyframe"
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>

      {/* Timeline track */}
      <div style={{ flex: 1, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {/* Tick marks */}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 0 2px' }}>
          {[0, 25, 50, 75, 100].map((t) => (
            <span key={t} style={{ fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{t}%</span>
          ))}
        </div>

        {/* Main track */}
        <div
          ref={trackRef}
          onClick={handleTrackClick}
          style={{
            position: 'relative', height: '32px',
            background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)', cursor: 'crosshair',
            overflow: 'visible',
          }}
        >
          {/* Tick lines */}
          {[25, 50, 75].map((t) => (
            <div key={t} style={{
              position: 'absolute', left: `${t}%`, top: 0, bottom: 0,
              width: '1px', background: 'rgba(255,255,255,0.05)',
            }} />
          ))}

          {/* Progress bar */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: `${progressPct}%`,
            background: 'rgba(74,222,128,0.08)',
            borderRadius: 'var(--radius-md)',
            transition: 'width 0.05s linear',
          }} />

          {/* Keyframe connection line */}
          {sorted.map((kf, i) => {
            if (i === 0) return null
            const prev = sorted[i - 1]
            return (
              <div key={`line-${kf.id}`} style={{
                position: 'absolute',
                left: `${prev.offset}%`,
                top: '50%',
                width: `${kf.offset - prev.offset}%`,
                height: '2px',
                background: 'rgba(249,115,22,0.3)',
                transform: 'translateY(-50%)',
              }} />
            )
          })}

          {/* Keyframe handles */}
          {keyframes.map((kf) => {
            const isActive = kf.id === activeKeyframeId
            return (
              <div
                key={kf.id}
                className="kf-handle"
                onMouseDown={(e) => handleDragStart(e, kf.id)}
                onClick={(e) => { e.stopPropagation(); setActiveKeyframe(kf.id) }}
                title={`Keyframe at ${kf.offset}%`}
                style={{
                  position: 'absolute',
                  left: `${kf.offset}%`,
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: isActive ? '14px' : '12px',
                  height: isActive ? '14px' : '12px',
                  borderRadius: '50%',
                  background: isActive ? 'var(--accent)' : 'var(--accent2)',
                  border: `2px solid ${isActive ? 'var(--bg-panel)' : 'var(--bg-elevated)'}`,
                  cursor: 'grab',
                  zIndex: 2,
                  transition: 'width 0.1s, height 0.1s',
                  boxShadow: isActive ? '0 0 0 3px rgba(74,222,128,0.25)' : 'none',
                }}
              >
                {/* Offset tooltip */}
                <div style={{
                  position: 'absolute', bottom: '18px', left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--bg-panel2)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)', padding: '1px 5px',
                  fontSize: '9px', color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  opacity: isActive ? 1 : 0,
                }}>
                  {kf.offset}%
                </div>
              </div>
            )
          })}

          {/* Playhead */}
          <div style={{
            position: 'absolute', top: '-4px', bottom: '-4px',
            left: `${progressPct}%`,
            width: '2px',
            background: 'var(--accent)',
            borderRadius: '1px',
            zIndex: 3,
            pointerEvents: 'none',
            transform: 'translateX(-50%)',
          }}>
            <div style={{
              position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%)',
              width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)',
            }} />
          </div>
        </div>

        {/* Offset labels below track */}
        <div style={{ position: 'relative', height: '12px' }}>
          {keyframes.map((kf) => (
            <div key={kf.id} style={{
              position: 'absolute', left: `${kf.offset}%`, transform: 'translateX(-50%)',
              fontSize: '9px', color: kf.id === activeKeyframeId ? 'var(--accent2)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap',
            }}>
              {kf.offset}%
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const iconBtn = {
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  width: '28px', height: '28px',
  background: 'transparent', border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)', color: 'var(--text-secondary)',
  cursor: 'pointer',
}
