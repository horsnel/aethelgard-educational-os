import { useRef, useCallback, useState } from 'react'
import type { ReactNode } from 'react'

interface SplitPaneProps {
  left: ReactNode
  right: ReactNode
  defaultLeftWidth?: number
}

export default function SplitPane({ left, right, defaultLeftWidth = 60 }: SplitPaneProps) {
  const [leftWidth, setLeftWidth] = useState(defaultLeftWidth)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const onMouseDown = useCallback(() => {
    setIsDragging(true)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'

    const onMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const newLeftWidth = ((e.clientX - rect.left) / rect.width) * 100
      const clamped = Math.max(30, Math.min(70, newLeftWidth))
      requestAnimationFrame(() => setLeftWidth(clamped))
    }
    const onUp = () => {
      setIsDragging(false)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [])

  return (
    <div ref={containerRef} className="flex h-full w-full overflow-hidden">
      <div
        className="h-full overflow-y-auto no-scrollbar"
        style={{ width: `${leftWidth}%` }}
      >
        {left}
      </div>

      <div
        className={`resizer flex-shrink-0 ${isDragging ? 'dragging' : ''}`}
        onMouseDown={onMouseDown}
      />

      <div
        className="h-full overflow-y-auto no-scrollbar"
        style={{ width: `${100 - leftWidth}%` }}
      >
        {right}
      </div>
    </div>
  )
}
