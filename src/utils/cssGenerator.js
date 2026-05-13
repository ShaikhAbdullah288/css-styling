export function generateCSS(store) {
  const { animationName, duration, delay, iterations, easing, direction, fillMode, keyframes } = store

  const sorted = [...keyframes].sort((a, b) => a.offset - b.offset)

  const keyframeBlocks = sorted.map((kf) => {
    const p = kf.properties
    const transform = buildTransform(p)
    const lines = [
      `    opacity: ${Number(p.opacity).toFixed(2)};`,
      `    transform: ${transform};`,
      `    border-radius: ${Math.round(p.borderRadius)}px;`,
      `    background: linear-gradient(135deg, ${p.color}, ${p.color2});`,
    ]
    return `  ${kf.offset}% {\n${lines.join('\n')}\n  }`
  }).join('\n\n')

  const animShorthand = [
    animationName,
    `${(duration / 1000).toFixed(1)}s`,
    easing,
    delay > 0 ? `${delay}ms` : null,
    iterations,
    direction !== 'normal' ? direction : null,
    fillMode !== 'none' ? fillMode : null,
  ].filter(Boolean).join(' ')

  return `@keyframes ${animationName} {\n${keyframeBlocks}\n}\n\n.animated-element {\n  animation: ${animShorthand};\n}`
}

export function buildTransform(p) {
  const parts = []
  if (p.translateX !== 0 || p.translateY !== 0) {
    parts.push(`translate(${Number(p.translateX).toFixed(1)}px, ${Number(p.translateY).toFixed(1)}px)`)
  }
  if (p.rotate !== 0) {
    parts.push(`rotate(${Number(p.rotate).toFixed(1)}deg)`)
  }
  if (p.scaleX !== 1 || p.scaleY !== 1) {
    parts.push(`scale(${Number(p.scaleX).toFixed(3)}, ${Number(p.scaleY).toFixed(3)})`)
  } else if (p.scale !== 1) {
    parts.push(`scale(${Number(p.scale).toFixed(3)})`)
  }
  if (p.skewX !== 0 || p.skewY !== 0) {
    parts.push(`skew(${Number(p.skewX).toFixed(1)}deg, ${Number(p.skewY).toFixed(1)}deg)`)
  }
  return parts.length > 0 ? parts.join(' ') : 'none'
}

export function injectLiveCSS(store, styleEl) {
  if (!styleEl) return

  const { duration, delay, iterations, easing, direction, fillMode, keyframes, isPlaying, playbackSpeed, shape } = store

  const sorted = [...keyframes].sort((a, b) => a.offset - b.offset)
   const skipBorderRadius = shape === 'circle' || shape === 'diamond';

  const keyframeBlocks = sorted.map((kf) => {
    const p = kf.properties
    const transform = buildTransform(p)
    return `  ${kf.offset}% {
    opacity: ${Number(p.opacity).toFixed(2)};
    transform: ${transform};
    // border-radius: ${Math.round(p.borderRadius)}px;
    background: linear-gradient(135deg, ${p.color}, ${p.color2});
  }`
  }).join('\n')

  const actualDuration = duration / (playbackSpeed || 1)

  styleEl.textContent = `
@keyframes __studioLive {
${keyframeBlocks}
}
#preview-element {
  animation-name: ${isPlaying ? '__studioLive' : 'none'};
  animation-duration: ${actualDuration}ms;
  animation-delay: ${delay}ms;
  animation-iteration-count: ${iterations};
  animation-timing-function: ${easing};
  animation-direction: ${direction};
  animation-fill-mode: ${fillMode};
  animation-play-state: running;
}
`
}
