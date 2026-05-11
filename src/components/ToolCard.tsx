import { useState } from 'react'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface ToolCardProps {
  icon: LucideIcon
  title: string
  description: string
  delay?: number
  onLaunch?: () => void
}

export default function ToolCard({ icon: Icon, title, description, delay = 0, onLaunch }: ToolCardProps) {
  const [launchState, setLaunchState] = useState<'idle' | 'launching' | 'opened'>('idle')

  const handleLaunch = () => {
    if (launchState !== 'idle') return
    setLaunchState('launching')
    onLaunch?.()
    setTimeout(() => setLaunchState('opened'), 1500)
    setTimeout(() => setLaunchState('idle'), 3500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-white rounded-xl border border-sovereign-stone/20 shadow-sovereign p-5
        transition-all duration-200 ease-out
        hover:-translate-y-0.5 hover:shadow-sovereign-hover hover:border-sovereign-brown/15
        flex flex-col gap-3"
    >
      <Icon size={20} className="text-sovereign-brown" />
      <div>
        <h3 className="text-[14px] font-semibold text-sovereign-espresso">{title}</h3>
        <p className="text-[12px] text-sovereign-stone mt-1 leading-relaxed line-clamp-2">{description}</p>
      </div>
      <div className="mt-auto flex items-center gap-2">
        <button
          onClick={handleLaunch}
          disabled={launchState !== 'idle'}
          className="luxury-button w-fit text-[11px] py-1.5 px-3 disabled:opacity-60"
        >
          {launchState === 'launching' ? 'Launching...' : launchState === 'opened' ? 'Opened' : 'Launch'}
        </button>
        {launchState === 'launching' && (
          <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            Launching...
          </span>
        )}
        {launchState === 'opened' && (
          <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            Opened
          </span>
        )}
      </div>
    </motion.div>
  )
}
