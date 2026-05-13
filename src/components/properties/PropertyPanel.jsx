import React from 'react'
import { HexColorPicker } from 'react-colorful'
import { useAnimationStore } from '../../store/animationStore'
import { EASINGS, ITERATIONS, DIRECTIONS, FILL_MODES } from '../../utils/easings'

export default function PropertyPanel() {
  const store = useAnimationStore()
  const activeKF = store.keyframes.find((k) => k.id === store.activeKeyframeId)

  return (
    <div style={{
      background: 'var(--bg-panel)', borderLeft: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%',
    }}>
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
        {['transform', 'style', 'settings'].map((tab) => (
          <button
            key={tab}
            onClick={() => store.setActiveTab(tab)}
            style={{
              flex: 1, padding: '9px 4px', fontSize: '11px', fontWeight: 500,
              background: store.activeTab === tab ? 'var(--bg-elevated)' : 'transparent',
              border: 'none', borderBottom: `2px solid ${store.activeTab === tab ? 'var(--accent)' : 'transparent'}`,
              color: store.activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer', fontFamily: 'var(--font-body)', textTransform: 'capitalize',
              transition: 'color 0.15s',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        {store.activeTab === 'transform' && activeKF && (
          <TransformTab kf={activeKF} />
        )}
        {store.activeTab === 'style' && activeKF && (
          <StyleTab kf={activeKF} />
        )}
        {store.activeTab === 'settings' && (
          <SettingsTab store={store} />
        )}
      </div>
    </div>
  )
}

function TransformTab({ kf }) {
  const { updateActiveKeyframeProperty: update } = useAnimationStore()
  const p = kf.properties

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <SectionLabel>Active keyframe: {kf.offset}%</SectionLabel>

      <PropSlider label="Opacity" prop="opacity" value={p.opacity}
        min={0} max={1} step={0.01} unit="" format={(v) => v.toFixed(2)} onChange={update} />

      <Divider label="Position" />
      <PropSlider label="TranslateX" prop="translateX" value={p.translateX}
        min={-200} max={200} step={1} unit="px" onChange={update} />
      <PropSlider label="TranslateY" prop="translateY" value={p.translateY}
        min={-200} max={200} step={1} unit="px" onChange={update} />

      <Divider label="Rotation" />
      <PropSlider label="Rotate" prop="rotate" value={p.rotate}
        min={-360} max={360} step={1} unit="°" onChange={update} />

      <Divider label="Scale" />
      <PropSlider label="Scale" prop="scale" value={p.scale}
        min={0} max={3} step={0.01} unit="×" format={(v) => v.toFixed(2)} onChange={update} />
      <PropSlider label="ScaleX" prop="scaleX" value={p.scaleX}
        min={-2} max={2} step={0.01} unit="×" format={(v) => v.toFixed(2)} onChange={update} />
      <PropSlider label="ScaleY" prop="scaleY" value={p.scaleY}
        min={-2} max={2} step={0.01} unit="×" format={(v) => v.toFixed(2)} onChange={update} />

      <Divider label="Skew" />
      <PropSlider label="SkewX" prop="skewX" value={p.skewX}
        min={-60} max={60} step={1} unit="°" onChange={update} />
      <PropSlider label="SkewY" prop="skewY" value={p.skewY}
        min={-60} max={60} step={1} unit="°" onChange={update} />
    </div>
  )
}

function StyleTab({ kf }) {
  const { updateActiveKeyframeProperty: update } = useAnimationStore()
  const p = kf.properties

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <SectionLabel>Active keyframe: {kf.offset}%</SectionLabel>

      <PropSlider label="Border Radius" prop="borderRadius" value={p.borderRadius}
        min={0} max={50} step={1} unit="%" onChange={update} />

      <Divider label="Gradient Colors" />

      <div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>Color Start</div>
        <HexColorPicker
          color={p.color}
          onChange={(v) => update('color', v)}
          style={{ width: '100%', height: '120px' }}
        />
        <div style={{ marginTop: '6px', display: 'flex', gap: '6px', alignItems: 'center' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: p.color, border: '1px solid var(--border)' }} />
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{p.color}</span>
        </div>
      </div>

      <div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>Color End</div>
        <HexColorPicker
          color={p.color2}
          onChange={(v) => update('color2', v)}
          style={{ width: '100%', height: '120px' }}
        />
        <div style={{ marginTop: '6px', display: 'flex', gap: '6px', alignItems: 'center' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: p.color2, border: '1px solid var(--border)' }} />
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{p.color2}</span>
        </div>
      </div>
    </div>
  )
}

function SettingsTab({ store }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <SectionLabel>Animation Settings</SectionLabel>

      <PropField label="Duration (ms)">
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="range" min="100" max="5000" step="50"
            value={store.duration}
            onChange={(e) => store.setDuration(e.target.value)}
          />
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', minWidth: '42px' }}>
            {store.duration}ms
          </span>
        </div>
      </PropField>

      <PropField label="Delay (ms)">
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="range" min="0" max="2000" step="50"
            value={store.delay}
            onChange={(e) => store.setDelay(e.target.value)}
          />
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', minWidth: '42px' }}>
            {store.delay}ms
          </span>
        </div>
      </PropField>

      <PropField label="Easing">
        <select value={store.easing} onChange={(e) => store.setEasing(e.target.value)}>
          {EASINGS.map((e) => <option key={e.value} value={e.value}>{e.label}</option>)}
        </select>
      </PropField>

      <PropField label="Iterations">
        <select value={store.iterations} onChange={(e) => store.setIterations(e.target.value)}>
          {ITERATIONS.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
        </select>
      </PropField>

      <PropField label="Direction">
        <select value={store.direction} onChange={(e) => store.setDirection(e.target.value)}>
          {DIRECTIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
        </select>
      </PropField>

      <PropField label="Fill Mode">
        <select value={store.fillMode} onChange={(e) => store.setFillMode(e.target.value)}>
          {FILL_MODES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
        </select>
      </PropField>
    </div>
  )
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function PropSlider({ label, prop, value, min, max, step, unit, format, onChange }) {
  const display = format ? format(Number(value)) : Number(value).toFixed(step < 1 ? 2 : 0)
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
        <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
          {display}{unit}
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(prop, Number(e.target.value))}
      />
    </div>
  )
}

function PropField({ label, children }) {
  return (
    <div>
      <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '5px' }}>{label}</div>
      {children}
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)',
      letterSpacing: '0.8px', textTransform: 'uppercase',
      padding: '4px 8px', background: 'var(--bg-elevated)',
      borderRadius: 'var(--radius-sm)', marginBottom: '2px',
    }}>
      {children}
    </div>
  )
}

function Divider({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      <span style={{ fontSize: '10px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{label}</span>
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
    </div>
  )
}
