import React, { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { css } from '@codemirror/lang-css'
import { oneDark } from '@codemirror/theme-one-dark'
import { Copy, Check } from 'lucide-react'
import { useAnimationStore } from '../../store/animationStore'
import { generateCSS } from '../../utils/cssGenerator'
import { copyToClipboard } from '../../utils/exporters'

export default function CodePanel() {
  const store = useAnimationStore()
  const [copied, setCopied] = useState(false)

  const cssText = generateCSS(store)

  const handleCopy = async () => {
    await copyToClipboard(cssText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div style={{
      background: '#0d1117',
      borderLeft: '1px solid var(--border)',
      borderTop: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100%', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '7px 12px', borderBottom: '1px solid #21262d', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80' }} />
          <span style={{ fontSize: '11px', color: '#8b949e', fontFamily: 'var(--font-mono)' }}>
            output.css
          </span>
        </div>
        <button
          onClick={handleCopy}
          style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            background: copied ? '#1a2e1a' : 'transparent',
            border: `1px solid ${copied ? '#4ade80' : '#30363d'}`,
            color: copied ? '#4ade80' : '#8b949e',
            borderRadius: '4px', padding: '3px 9px',
            fontSize: '11px', cursor: 'pointer', fontFamily: 'var(--font-body)',
            transition: 'all 0.15s',
          }}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Code editor (read-only) */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <CodeMirror
          value={cssText}
          extensions={[css()]}
          theme={oneDark}
          editable={false}
          basicSetup={{
            lineNumbers: true,
            foldGutter: false,
            dropCursor: false,
            allowMultipleSelections: false,
            indentOnInput: false,
          }}
          style={{ height: '100%', fontSize: '12px' }}
        />
      </div>
    </div>
  )
}
