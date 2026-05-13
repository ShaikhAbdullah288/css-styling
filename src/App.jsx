import React, { useEffect } from 'react'
import { Toaster } from 'sonner'
import TopBar from './components/layout/TopBar'
import Sidebar from './components/layout/Sidebar'
import Canvas from './components/canvas/Canvas'
import PropertyPanel from './components/properties/PropertyPanel'
import Timeline from './components/timeline/Timeline'
import CodePanel from './components/code/CodePanel'
import { useAnimationStore } from './store/animationStore'

export default function App() {
  const { undo, redo, loadPreset } = useAnimationStore()

  // Load default preset on mount
  useEffect(() => {
    loadPreset('Spin')
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      const tag = e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') { e.preventDefault(); undo() }
      if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) { e.preventDefault(); redo() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [undo, redo])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: 'var(--bg-root)' }}>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--bg-panel2)', border: '1px solid var(--border)',
            color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: '13px',
          },
        }}
      />

      <TopBar />

      {/* Main layout */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '190px 1fr 240px', gridTemplateRows: '1fr 150px', overflow: 'hidden', minHeight: 0 }}>

        {/* Sidebar */}
        <div style={{ gridRow: '1 / 3', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <Sidebar />
        </div>

        {/* Canvas */}
        <div style={{ overflow: 'hidden' }}>
          <Canvas />
        </div>

        {/* Property panel */}
        <div style={{ gridRow: '1 / 2', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <PropertyPanel />
        </div>

        {/* Timeline */}
        <div style={{ overflow: 'hidden' }}>
          <Timeline />
        </div>

        {/* Code panel */}
        <div style={{ overflow: 'hidden' }}>
          <CodePanel />
        </div>
      </div>
    </div>
  )
}
