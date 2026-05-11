import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import CmdKBar from './components/CmdKBar'
import CommandCenter from './pages/CommandCenter'
import Nexus from './pages/Nexus'
import Forge from './pages/Forge'
import Vault from './pages/Vault'
import LegalWing from './pages/LegalWing'
import MedicalWing from './pages/MedicalWing'
import FinanceWing from './pages/FinanceWing'
import InfrastructureWing from './pages/InfrastructureWing'
import UtilityBox from './pages/UtilityBox'
import AudioLab from './pages/AudioLab'
import NotFound from './pages/NotFound'
import { useIsMobile } from './hooks/use-mobile'

interface CmdKContextType {
  open: boolean
  setOpen: (v: boolean) => void
  query: string
  setQuery: (v: string) => void
  toggle: () => void
}

export const CmdKContext = createContext<CmdKContextType>({
  open: false,
  setOpen: () => {},
  query: '',
  setQuery: () => {},
  toggle: () => {},
})

export const useCmdK = () => useContext(CmdKContext)

export default function App() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const location = useLocation()
  const isMobile = useIsMobile()

  const toggle = useCallback(() => setOpen(v => !v), [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        toggle()
      }
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [toggle])

  return (
    <CmdKContext.Provider value={{ open, setOpen, query, setQuery, toggle }}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-sovereign-brown focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-[13px]">
        Skip to main content
      </a>
      <div className="flex h-screen w-screen overflow-hidden bg-sovereign-bone">
        <Sidebar />
        <main id="main-content" className={`flex-1 overflow-hidden bg-sovereign-white ${isMobile ? 'ml-0' : 'md:ml-[72px]'}`}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<CommandCenter />} />
              <Route path="/nexus" element={<Nexus />} />
              <Route path="/forge" element={<Forge />} />
              <Route path="/vault" element={<Vault />} />
              <Route path="/legal" element={<LegalWing />} />
              <Route path="/medical" element={<MedicalWing />} />
              <Route path="/finance" element={<FinanceWing />} />
              <Route path="/infrastructure" element={<InfrastructureWing />} />
              <Route path="/utility" element={<UtilityBox />} />
              <Route path="/audio" element={<AudioLab />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>
        <CmdKBar />
      </div>
    </CmdKContext.Provider>
  )
}
