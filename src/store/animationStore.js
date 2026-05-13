import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { PRESETS } from '../utils/presets'

const DEFAULT_KEYFRAMES = [
  {
    id: 'kf-0',
    offset: 0,
    properties: {
      opacity: 1, translateX: 0, translateY: 0,
      rotate: 0, scale: 1, scaleX: 1, scaleY: 1,
      skewX: 0, skewY: 0, borderRadius: 10,
      color: '#4ade80', color2: '#22d3ee',
    },
  },
  {
    id: 'kf-100',
    offset: 100,
    properties: {
      opacity: 1, translateX: 0, translateY: 0,
      rotate: 360, scale: 1, scaleX: 1, scaleY: 1,
      skewX: 0, skewY: 0, borderRadius: 10,
      color: '#22d3ee', color2: '#4ade80',
    },
  },
]

export const useAnimationStore = create(
  immer((set, get) => ({
    // ── Animation settings ──────────────────────────────────────────
    animationName: 'myAnimation',
    duration: 1200,
    delay: 0,
    iterations: 'infinite',
    easing: 'ease-in-out',
    direction: 'normal',
    fillMode: 'both',

    // ── Keyframes ───────────────────────────────────────────────────
    keyframes: DEFAULT_KEYFRAMES,
    activeKeyframeId: 'kf-0',

    // ── Element shape ───────────────────────────────────────────────
    shape: 'rect',      // rect | circle | triangle | star | diamond
    elementSize: 80,

    // ── Playback ────────────────────────────────────────────────────
    isPlaying: false,
    playbackSpeed: 1,
    currentTime: 0,

    // ── UI state ────────────────────────────────────────────────────
    activePreset: null,
    showGrid: true,
    canvasBg: '#0a0a0a',
    activeTab: 'transform', // transform | style

    // ── History for undo/redo ───────────────────────────────────────
    history: [],
    historyIndex: -1,

    // ── Actions: settings ───────────────────────────────────────────
    setAnimationName: (name) => set((s) => { s.animationName = name }),
    setDuration: (v) => set((s) => { s.duration = Number(v) }),
    setDelay: (v) => set((s) => { s.delay = Number(v) }),
    setIterations: (v) => set((s) => { s.iterations = v }),
    setEasing: (v) => set((s) => { s.easing = v }),
    setDirection: (v) => set((s) => { s.direction = v }),
    setFillMode: (v) => set((s) => { s.fillMode = v }),
    setShape: (v) => set((s) => { s.shape = v }),
    setElementSize: (v) => set((s) => { s.elementSize = Number(v) }),
    setShowGrid: (v) => set((s) => { s.showGrid = v }),
    setCanvasBg: (v) => set((s) => { s.canvasBg = v }),
    setActiveTab: (v) => set((s) => { s.activeTab = v }),
    setPlaybackSpeed: (v) => set((s) => { s.playbackSpeed = Number(v) }),
    setCurrentTime: (v) => set((s) => { s.currentTime = Number(v) }),

    // ── Actions: playback ───────────────────────────────────────────
    play: () => set((s) => { s.isPlaying = true }),
    pause: () => set((s) => { s.isPlaying = false }),
    togglePlay: () => set((s) => { s.isPlaying = !s.isPlaying }),
    reset: () => set((s) => { s.isPlaying = false; s.currentTime = 0 }),

    // ── Actions: keyframes ──────────────────────────────────────────
    setActiveKeyframe: (id) => set((s) => { s.activeKeyframeId = id }),

    addKeyframe: (offset) => {
      const { keyframes } = get()
      const sorted = [...keyframes].sort((a, b) => a.offset - b.offset)
      let lo = sorted[0], hi = sorted[sorted.length - 1]
      for (let i = 0; i < sorted.length - 1; i++) {
        if (sorted[i].offset <= offset && sorted[i + 1].offset >= offset) {
          lo = sorted[i]; hi = sorted[i + 1]; break
        }
      }
      const t = hi.offset === lo.offset ? 0 : (offset - lo.offset) / (hi.offset - lo.offset)
      const lerp = (a, b) => a + (b - a) * t
      const lp = lo.properties; const hp = hi.properties
      const newKF = {
        id: `kf-${Date.now()}`,
        offset,
        properties: {
          opacity: lerp(lp.opacity, hp.opacity),
          translateX: lerp(lp.translateX, hp.translateX),
          translateY: lerp(lp.translateY, hp.translateY),
          rotate: lerp(lp.rotate, hp.rotate),
          scale: lerp(lp.scale, hp.scale),
          scaleX: lerp(lp.scaleX, hp.scaleX),
          scaleY: lerp(lp.scaleY, hp.scaleY),
          skewX: lerp(lp.skewX, hp.skewX),
          skewY: lerp(lp.skewY, hp.skewY),
          borderRadius: lerp(lp.borderRadius, hp.borderRadius),
          color: lp.color,
          color2: lp.color2,
        },
      }
      set((s) => {
        s.keyframes.push(newKF)
        s.keyframes.sort((a, b) => a.offset - b.offset)
        s.activeKeyframeId = newKF.id
      })
    },

    removeKeyframe: (id) => set((s) => {
      if (s.keyframes.length <= 2) return
      s.keyframes = s.keyframes.filter((k) => k.id !== id)
      if (s.activeKeyframeId === id) s.activeKeyframeId = s.keyframes[0].id
    }),

    updateKeyframeOffset: (id, offset) => set((s) => {
      const kf = s.keyframes.find((k) => k.id === id)
      if (kf) { kf.offset = Math.max(0, Math.min(100, offset)) }
      s.keyframes.sort((a, b) => a.offset - b.offset)
    }),

    updateKeyframeProperty: (id, prop, value) => set((s) => {
      const kf = s.keyframes.find((k) => k.id === id)
      if (kf) kf.properties[prop] = value
    }),

    updateActiveKeyframeProperty: (prop, value) => set((s) => {
      const kf = s.keyframes.find((k) => k.id === s.activeKeyframeId)
      if (kf) kf.properties[prop] = value
    }),

    // ── Actions: presets ────────────────────────────────────────────
    loadPreset: (presetName) => {
      const preset = PRESETS.find((p) => p.name === presetName)
      if (!preset) return
      set((s) => {
        s.keyframes = preset.keyframes.map((kf, i) => ({
          id: `kf-${Date.now()}-${i}`,
          offset: kf.offset,
          properties: { ...kf.properties },
        }))
        s.duration = preset.duration || 1200
        s.easing = preset.easing || 'ease-in-out'
        s.iterations = preset.iterations || 'infinite'
        s.direction = preset.direction || 'normal'
        s.activeKeyframeId = s.keyframes[0].id
        s.activePreset = presetName
        s.isPlaying = true
      })
    },

    // ── Actions: history ────────────────────────────────────────────
    pushHistory: () => set((s) => {
      const snap = JSON.stringify(s.keyframes)
      s.history = s.history.slice(0, s.historyIndex + 1)
      s.history.push(snap)
      if (s.history.length > 50) s.history.shift()
      s.historyIndex = s.history.length - 1
    }),

    undo: () => set((s) => {
      if (s.historyIndex > 0) {
        s.historyIndex--
        s.keyframes = JSON.parse(s.history[s.historyIndex])
      }
    }),

    redo: () => set((s) => {
      if (s.historyIndex < s.history.length - 1) {
        s.historyIndex++
        s.keyframes = JSON.parse(s.history[s.historyIndex])
      }
    }),
  }))
)
