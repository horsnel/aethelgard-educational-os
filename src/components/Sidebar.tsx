import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  Home,
  Compass,
  Hammer,
  Lock,
  Headphones,
  Stethoscope,
  Scale,
  TrendingUp,
  Building,
  Toolbox,
  Menu,
  X,
} from 'lucide-react'
import { useIsMobile } from '../hooks/use-mobile'

const modules = [
  { icon: Home, label: 'Command Center', path: '/' },
  { icon: Compass, label: 'The Nexus', path: '/nexus' },
  { icon: Hammer, label: 'The Forge', path: '/forge' },
  { icon: Lock, label: 'The Vault', path: '/vault' },
  { icon: Headphones, label: 'Audio Lab', path: '/audio' },
  { icon: Stethoscope, label: 'Medical Wing', path: '/medical' },
  { icon: Scale, label: 'Legal Wing', path: '/legal' },
  { icon: TrendingUp, label: 'Finance Wing', path: '/finance' },
  { icon: Building, label: 'Infrastructure', path: '/infrastructure' },
  { icon: Toolbox, label: 'Utility Box', path: '/utility' },
]

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const isMobile = useIsMobile()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (path: string) => {
    navigate(path)
    if (isMobile) setMobileOpen(false)
  }

  const sidebarContent = (
    <aside
      className={`${
        isMobile
          ? 'fixed left-0 top-0 h-full w-[72px] bg-sovereign-brown flex flex-col items-center py-4 z-50 select-none'
          : 'fixed left-0 top-0 h-full w-[72px] bg-sovereign-brown flex flex-col items-center py-4 z-50 select-none'
      }`}
    >
      <div className="mb-6" aria-label="Aethelgard logo">
        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
          <span className="text-white font-serif text-[14px] font-bold">A</span>
        </div>
      </div>

      <nav className="flex flex-col items-center gap-1 flex-1">
        {modules.map((mod, idx) => {
          const Icon = mod.icon
          const isActive = location.pathname === mod.path
          return (
            <div
              key={mod.path}
              className="relative"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <button
                onClick={() => handleNav(mod.path)}
                aria-label={mod.label}
                className={`
                  w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-200 relative
                  ${isActive
                    ? 'text-white'
                    : 'text-sovereign-stone hover:text-sovereign-boneoverlay'
                  }
                `}
                style={{
                  borderLeft: isActive ? '2px solid white' : '2px solid transparent',
                }}
              >
                <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-white/10 rounded-lg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {hoveredIdx === idx && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, x: -4 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, x: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-lg glass-overlay whitespace-nowrap z-[60]"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-sovereign-slate">
                      {mod.label}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </nav>

      <div className="mt-auto" aria-label="User profile">
        <div className="w-7 h-7 rounded-full bg-sovereign-boneoverlay/30 flex items-center justify-center">
          <span className="text-[10px] font-medium text-sovereign-bone">JD</span>
        </div>
      </div>
    </aside>
  )

  if (isMobile) {
    return (
      <>
        {/* Floating hamburger button */}
        <button
          onClick={() => setMobileOpen(true)}
          className="fixed top-4 left-4 z-[60] w-10 h-10 rounded-lg bg-sovereign-brown text-white flex items-center justify-center shadow-lg"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        {/* Backdrop */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 z-[55]"
              onClick={() => setMobileOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Sidebar overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ x: -72 }}
              animate={{ x: 0 }}
              exit={{ x: -72 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed left-0 top-0 h-full z-[58]"
            >
              {/* Close button inside sidebar */}
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-[-40px] w-8 h-8 rounded-lg bg-white/20 text-white flex items-center justify-center"
                aria-label="Close navigation menu"
              >
                <X size={16} />
              </button>
              {sidebarContent}
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )
  }

  return sidebarContent
}
