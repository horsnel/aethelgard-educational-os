import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SovereignCard from '../components/SovereignCard'
import {
  FileText, Clock, TrendingUp, BookOpen,
  Users, Building2, Globe, Activity,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const tickerItems = [
  { title: 'Harvard Med — Cardiology Update 2024', source: 'Harvard Medical School', domain: 'Medical', image: '/images/ticker-1.jpg' },
  { title: 'Oxford Law — Contract Law Reform', source: 'Oxford University', domain: 'Legal', image: '/images/ticker-2.jpg' },
  { title: 'Johns Hopkins — Neurosurgery Advances', source: 'Johns Hopkins', domain: 'Medical', image: '/images/ticker-3.jpg' },
  { title: 'MIT — Urban Infrastructure AI', source: 'MIT', domain: 'Infrastructure', image: '/images/ticker-4.jpg' },
  { title: 'Cambridge — Financial Regulation Review', source: 'Cambridge University', domain: 'Financial', image: '/images/ticker-5.jpg' },
]

const pinnedSessions = [
  { title: 'Cardiac Physiology — Chapter 7', doc: 'Cardiology_Primer.pdf', time: '2h ago' },
  { title: 'Contract Law Precedents', doc: 'Precedent_Mapper.docx', time: '5h ago' },
  { title: 'Market Volatility Analysis Q3', doc: 'Volatility_Report.xlsx', time: '1d ago' },
]

const recentDiscoveries = [
  { title: 'New EU Data Protection Framework', source: 'European Commission', image: '/images/nexus-thumb-2.jpg' },
  { title: 'Sustainable Concrete Mixtures', source: 'Stanford Engineering', image: '/images/nexus-thumb-4.jpg' },
  { title: 'AI in Diagnostic Imaging', source: 'Mayo Clinic', image: '/images/nexus-thumb-1.jpg' },
]

export default function CommandCenter() {
  const heroRef = useRef<HTMLDivElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const [, setShowHero] = useState(true)

  useEffect(() => {
    if (!heroRef.current || !dashboardRef.current) return

    const wrap = heroRef.current.querySelector('.fold-wrapper')
    const content = heroRef.current.querySelectorAll('.fold-content')
    if (!wrap || content.length < 2) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1.5,
        onLeave: () => setShowHero(false),
        onEnterBack: () => setShowHero(true),
      },
    })

    tl.set(content[0], { transformOrigin: '50% 0%', zIndex: 10 })
    tl.set(content[1], { transformOrigin: '50% 100%', zIndex: 9, top: '100%', yPercent: -100, rotationX: -100 })

    tl.to(content[0], { rotationX: -100, ease: 'power2.inOut' }, 0)
    tl.to(content[0], { yPercent: 0, opacity: 1 }, '<')
    tl.to(content[0], { yPercent: -150, opacity: 0, duration: 0.5, ease: 'power4.inOut' })
    tl.to(content[1], { yPercent: 0, rotationX: 0, ease: 'power4.inOut' })
    tl.to(content[1], { opacity: 1 }, '<')

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const heatmapData = Array.from({ length: 35 }, () => Math.random())

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full overflow-y-auto"
    >
      {/* Cinematic Hero */}
      <div ref={heroRef} className="hero-section">
        <div className="fold-wrapper">
          <div className="fold-content">
            <img src="/images/hero-study-space.jpg" alt="Study Space" />
            <div className="hero-text-overlay">
              <h1 className="hero-title">AETHELGARD</h1>
              <p className="hero-subtitle">Unified Educational Intelligence</p>
              <div className="scroll-indicator">
                <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1" y="1" width="14" height="22" rx="7" />
                  <line x1="8" y1="6" x2="8" y2="12" />
                </svg>
                <span>Scroll to enter</span>
              </div>
            </div>
          </div>
          <div className="fold-content" style={{ opacity: 0 }}>
            <div className="w-full h-full bg-sovereign-bone flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-sovereign-brown/10 flex items-center justify-center mx-auto mb-4">
                  <Activity size={28} className="text-sovereign-brown" />
                </div>
                <h2 className="font-serif text-[32px] text-sovereign-brown">Command Center</h2>
                <p className="text-[13px] text-sovereign-stone mt-2">Your intelligence dashboard awaits</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard */}
      <div ref={dashboardRef} className="px-8 py-8">
        <div className="page-label mb-6">COMMAND CENTER</div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: 'Resources Indexed', value: '2,847', icon: BookOpen },
            { label: 'Domains Covered', value: '4', icon: Globe },
            { label: 'Institutions', value: '156', icon: Building2 },
            { label: 'Active Users', value: '1,204', icon: Users },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-sovereign-stone/20 p-5 shadow-sovereign">
              <div className="flex items-center gap-2 mb-2">
                <stat.icon size={14} className="text-sovereign-stone" />
                <span className="metadata-text">{stat.label}</span>
              </div>
              <span className="font-mono text-[28px] font-medium text-sovereign-brown">{stat.value}</span>
            </div>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Activity Heatmap */}
          <SovereignCard span="col-span-1 md:col-span-2 row-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={14} className="text-sovereign-stone" />
              <span className="section-header">Activity Heatmap</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {heatmapDays.map(day => (
                <div key={day} className="text-center metadata-text mb-1">{day}</div>
              ))}
              {heatmapData.map((intensity, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-sm transition-colors duration-200"
                  style={{
                    backgroundColor: intensity > 0.7
                      ? '#3D2B1F'
                      : intensity > 0.4
                        ? '#C4B8AD'
                        : intensity > 0.15
                          ? '#E5E5E5'
                          : '#F8F7F4',
                  }}
                />
              ))}
            </div>
          </SovereignCard>

          {/* Pinned Sessions */}
          <SovereignCard>
            <div className="flex items-center gap-2 mb-3">
              <FileText size={14} className="text-sovereign-stone" />
              <span className="section-header">Pinned Sessions</span>
            </div>
            <div className="flex flex-col gap-2">
              {pinnedSessions.map((session, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-sovereign-bone transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-sovereign-bone flex items-center justify-center flex-shrink-0">
                    <FileText size={14} className="text-sovereign-stone" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] text-sovereign-espresso truncate">{session.title}</p>
                    <p className="text-[11px] text-sovereign-stone mt-0.5">{session.doc} · {session.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </SovereignCard>

          {/* Recent Discoveries */}
          <SovereignCard>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-sovereign-stone" />
              <span className="section-header">Recent Discoveries</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {recentDiscoveries.map((disc, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <img src={disc.image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[13px] text-sovereign-espresso truncate group-hover:text-sovereign-brown transition-colors">{disc.title}</p>
                    <p className="text-[11px] text-sovereign-stone">{disc.source}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </SovereignCard>
        </div>

        {/* Global Scrape Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-sovereign-bone border border-sovereign-stone/20 rounded-xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-5 py-3 border-b border-sovereign-faintstone">
            <Clock size={14} className="text-sovereign-stone" />
            <span className="section-header">Global Scrape Ticker</span>
          </div>
          <div className="overflow-hidden py-3">
            <div className="marquee-track">
              {[...tickerItems, ...tickerItems].map((item, i) => (
                <div key={i} className="flex items-center gap-4 px-6 flex-shrink-0">
                  <img src={item.image} alt="" className="w-16 h-10 rounded-lg object-cover" />
                  <div>
                    <p className="text-[13px] text-sovereign-espresso whitespace-nowrap">{item.title}</p>
                    <p className="text-[11px] text-sovereign-stone">{item.source} · {item.domain}</p>
                  </div>
                  <div className="w-px h-8 bg-sovereign-faintstone mx-2" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
