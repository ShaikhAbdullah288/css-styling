import { generateCSS } from './cssGenerator'

export function copyToClipboard(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text)
  }
  const el = document.createElement('textarea')
  el.value = text
  document.body.appendChild(el)
  el.select()
  document.execCommand('copy')
  document.body.removeChild(el)
  return Promise.resolve()
}

export function downloadCSS(store) {
  const css = generateCSS(store)
  const blob = new Blob([css], { type: 'text/css' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${store.animationName || 'animation'}.css`
  a.click()
  URL.revokeObjectURL(url)
}

export function downloadJSON(store) {
  const data = {
    animationName: store.animationName,
    duration: store.duration,
    delay: store.delay,
    iterations: store.iterations,
    easing: store.easing,
    direction: store.direction,
    fillMode: store.fillMode,
    keyframes: store.keyframes,
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${store.animationName || 'animation'}.json`
  a.click()
  URL.revokeObjectURL(url)
}
