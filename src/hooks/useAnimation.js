import { useEffect, useRef } from 'react'
import { useAnimationStore } from '../store/animationStore'
import { injectLiveCSS } from '../utils/cssGenerator'

export function useAnimation() {
  const styleRef = useRef(null)
  const store = useAnimationStore()

  // Inject or create the style element
  useEffect(() => {
    let el = document.getElementById('__studio-live-styles')
    if (!el) {
      el = document.createElement('style')
      el.id = '__studio-live-styles'
      document.head.appendChild(el)
    }
    styleRef.current = el
    return () => {
      if (el && el.parentNode) el.parentNode.removeChild(el)
    }
  }, [])

  // Re-inject CSS whenever relevant state changes
  useEffect(() => {
    injectLiveCSS(store, styleRef.current)
  }, [
    store.keyframes,
    store.duration,
    store.delay,
    store.iterations,
    store.easing,
    store.direction,
    store.fillMode,
    store.isPlaying,
    store.playbackSpeed,
  ])

  // Force animation restart when keyframes or settings change
  useEffect(() => {
    const el = document.getElementById('preview-element')
    if (!el || !store.isPlaying) return
    el.style.animationName = 'none'
    el.offsetHeight // reflow
    el.style.animationName = ''
  }, [
    store.keyframes,
    store.easing,
    store.direction,
    store.iterations,
  ])
}
