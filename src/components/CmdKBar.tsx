import { motion, AnimatePresence } from 'framer-motion'
import { useCmdK } from '../App'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import {
  Home, Compass, Hammer, Lock, Headphones, Stethoscope,
  Scale, TrendingUp, Building, Toolbox, ArrowRight,
} from 'lucide-react'

const commands = [
  { icon: Home, label: 'Command Center', path: '/', category: 'Navigation' },
  { icon: Compass, label: 'The Nexus', path: '/nexus', category: 'Navigation' },
  { icon: Hammer, label: 'The Forge', path: '/forge', category: 'Navigation' },
  { icon: Lock, label: 'The Vault', path: '/vault', category: 'Navigation' },
  { icon: Headphones, label: 'Audio Lab', path: '/audio', category: 'Tools' },
  { icon: Stethoscope, label: 'Medical Wing', path: '/medical', category: 'Wings' },
  { icon: Scale, label: 'Legal Wing', path: '/legal', category: 'Wings' },
  { icon: TrendingUp, label: 'Finance Wing', path: '/finance', category: 'Wings' },
  { icon: Building, label: 'Infrastructure Wing', path: '/infrastructure', category: 'Wings' },
  { icon: Toolbox, label: 'Utility Box', path: '/utility', category: 'Tools' },
]

export default function CmdKBar() {
  const { open, setOpen, query, setQuery } = useCmdK()
  const navigate = useNavigate()
  const [selectedIdx, setSelectedIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  )

  const grouped = filtered.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, typeof commands>)

  useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus()
    }
  }, [open])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIdx(i => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIdx(i => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const item = filtered[selectedIdx]
      if (item) {
        navigate(item.path)
        setOpen(false)
        setQuery('')
      }
    }
  }

  let flatIdx = 0

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-sovereign-espresso/20 z-[70]"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-[15vh] left-1/2 -translate-x-1/2 w-[640px] max-h-[480px] glass-overlay shadow-[0_24px_80px_rgba(0,0,0,0.12)] z-[80] flex flex-col overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-sovereign-faintstone">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-sovereign-stone">
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search modules or type a command..."
                className="flex-1 bg-transparent text-[16px] text-sovereign-espresso placeholder:text-sovereign-stone outline-none"
              />
              <kbd className="text-[10px] font-mono text-sovereign-stone bg-sovereign-bone px-1.5 py-0.5 rounded border border-sovereign-faintstone">ESC</kbd>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <div className="px-5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-sovereign-stone">
                    {category}
                  </div>
                  {items.map(item => {
                    const Icon = item.icon
                    const isSelected = flatIdx === selectedIdx
                    const idx = flatIdx++
                    return (
                      <button
                        key={item.path}
                        onClick={() => {
                          navigate(item.path)
                          setOpen(false)
                          setQuery('')
                        }}
                        onMouseEnter={() => setSelectedIdx(idx)}
                        className={`
                          w-full flex items-center gap-3 px-5 py-2.5 text-left transition-colors duration-75
                          ${isSelected ? 'bg-sovereign-bone' : 'bg-transparent'}
                        `}
                      >
                        <Icon size={16} className="text-sovereign-stone" />
                        <span className="flex-1 text-[13px] text-sovereign-espresso">{item.label}</span>
                        {isSelected && <ArrowRight size={14} className="text-sovereign-stone" />}
                      </button>
                    )
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="px-5 py-8 text-center text-[13px] text-sovereign-stone">
                  No results found for &ldquo;{query}&rdquo;
                </div>
              )}
            </div>

            <div className="px-5 py-2.5 border-t border-sovereign-faintstone flex items-center gap-4 text-[10px] text-sovereign-stone">
              <span className="flex items-center gap-1">
                <kbd className="font-mono bg-sovereign-bone px-1 rounded border border-sovereign-faintstone">↑↓</kbd> to navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="font-mono bg-sovereign-bone px-1 rounded border border-sovereign-faintstone">↵</kbd> to select
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
