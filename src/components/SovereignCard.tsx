import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SovereignCardProps {
  children: ReactNode
  className?: string
  span?: string
}

export default function SovereignCard({ children, className = '', span = '' }: SovereignCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className={`
        bg-white rounded-xl border border-sovereign-stone/20
        shadow-sovereign p-6
        transition-all duration-200 ease-out
        hover:-translate-y-0.5 hover:shadow-sovereign-hover hover:border-sovereign-brown/15
        ${span} ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
