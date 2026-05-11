import { motion } from 'framer-motion'
import { useState } from 'react'
import SovereignCard from '../components/SovereignCard'
import PillFilter from '../components/PillFilter'
import { Package, Globe } from 'lucide-react'

const domainColors: Record<string, string> = {
  Medical: '#C0392B',
  Legal: '#3D2B1F',
  Financial: '#1E8449',
  Infrastructure: '#2874A6',
}

const nexusData = [
  { id: '1', title: 'Advances in Cardiovascular Surgery Techniques', source: 'Harvard Medical School', country: 'US', domain: 'Medical', date: 'Dec 15, 2024', excerpt: 'A comprehensive review of minimally invasive approaches to cardiac valve replacement...', image: '/images/nexus-thumb-1.jpg' },
  { id: '2', title: 'European Contract Law Harmonization Framework', source: 'Oxford University', country: 'UK', domain: 'Legal', date: 'Dec 14, 2024', excerpt: 'Analysis of the proposed EU-wide standardization of contract law principles...', image: '/images/nexus-thumb-2.jpg' },
  { id: '3', title: 'Algorithmic Trading in Emerging Markets', source: 'MIT Sloan', country: 'US', domain: 'Financial', date: 'Dec 13, 2024', excerpt: 'New methodologies for high-frequency trading in volatile Southeast Asian markets...', image: '/images/nexus-thumb-3.jpg' },
  { id: '4', title: 'Sustainable Urban Infrastructure Planning', source: 'TU Delft', country: 'NL', domain: 'Infrastructure', date: 'Dec 12, 2024', excerpt: 'Integration of green corridors and renewable energy systems in metropolitan zones...', image: '/images/nexus-thumb-4.jpg' },
  { id: '5', title: 'Neural Pathways in Cognitive Rehabilitation', source: 'Johns Hopkins', country: 'US', domain: 'Medical', date: 'Dec 11, 2024', excerpt: 'Breakthrough research in neuroplasticity-based therapies for stroke patients...', image: '/images/nexus-thumb-1.jpg' },
  { id: '6', title: 'International Arbitration: New Precedents', source: 'LSE', country: 'UK', domain: 'Legal', date: 'Dec 10, 2024', excerpt: 'Landmark cases reshaping commercial dispute resolution across jurisdictions...', image: '/images/nexus-thumb-2.jpg' },
  { id: '7', title: 'Carbon Credit Markets: 2025 Outlook', source: 'Cambridge', country: 'UK', domain: 'Financial', date: 'Dec 9, 2024', excerpt: 'Projected growth trajectories and regulatory changes in global carbon trading...', image: '/images/nexus-thumb-3.jpg' },
  { id: '8', title: 'Smart Grid Resilience Architecture', source: 'ETH Zurich', country: 'CH', domain: 'Infrastructure', date: 'Dec 8, 2024', excerpt: 'Decentralized energy distribution networks with AI-powered fault detection...', image: '/images/nexus-thumb-4.jpg' },
  { id: '9', title: 'Pharmacogenomics in Cancer Treatment', source: 'Mayo Clinic', country: 'US', domain: 'Medical', date: 'Dec 7, 2024', excerpt: 'Personalized chemotherapy protocols based on genetic profiling...', image: '/images/nexus-thumb-1.jpg' },
]

const filterOptions = ['All', 'Medical', 'Legal', 'Financial', 'Infrastructure']

const sourceCountries = [
  { name: 'United States', count: 342, x: 22, y: 38 },
  { name: 'United Kingdom', count: 198, x: 48, y: 28 },
  { name: 'Netherlands', count: 87, x: 49, y: 30 },
  { name: 'Switzerland', count: 64, x: 51, y: 33 },
  { name: 'Germany', count: 156, x: 51, y: 30 },
  { name: 'Australia', count: 45, x: 85, y: 72 },
  { name: 'Singapore', count: 38, x: 78, y: 55 },
  { name: 'Japan', count: 72, x: 88, y: 36 },
]

export default function Nexus() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lowData, setLowData] = useState(false)
  const [packagingId, setPackagingId] = useState<string | null>(null)

  const filtered = activeFilter === 'All'
    ? nexusData
    : nexusData.filter(item => item.domain === activeFilter)

  const handlePackage = (id: string) => {
    setPackagingId(id)
    setTimeout(() => setPackagingId(null), 3000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full overflow-y-auto"
    >
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 border-b border-sovereign-faintstone px-8 py-4">
        <div className="page-label mb-1">THE NEXUS — DISCOVERY ENGINE</div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <PillFilter options={filterOptions} active={activeFilter} onChange={setActiveFilter} />
          <label className="flex items-center gap-2 cursor-pointer">
            <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-sovereign-stone">Low-Data Mode</span>
            <button
              onClick={() => setLowData(!lowData)}
              aria-label="Toggle low-data mode"
              className={`w-8 h-4.5 rounded-full transition-colors duration-200 relative ${lowData ? 'bg-sovereign-brown' : 'bg-sovereign-stone/30'}`}
              style={{ width: 36, height: 20 }}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-[3px] transition-all duration-200 ${lowData ? 'left-[19px]' : 'left-[3px]'}`} />
            </button>
          </label>
        </div>
      </div>

      <div className="flex">
        {/* Content Grid */}
        <div className="flex-1 px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <SovereignCard className="h-full flex flex-col">
                  {!lowData && (
                    <img src={item.image} alt="" className="w-full h-36 object-cover rounded-lg mb-4" />
                  )}
                  <span
                    className="inline-flex self-start px-2 py-1 rounded-full text-[11px] font-medium uppercase tracking-[0.04em] mb-2"
                    style={{
                      backgroundColor: domainColors[item.domain] + '15',
                      color: domainColors[item.domain],
                    }}
                  >
                    {item.domain}
                  </span>
                  <h3 className="font-serif text-[18px] text-sovereign-espresso leading-snug mb-2">{item.title}</h3>
                  <p className="text-[12px] text-sovereign-stone mb-2">{item.source} · {item.country} · {item.date}</p>
                  <p className="text-[13px] text-sovereign-slate leading-relaxed line-clamp-2 mb-4 flex-1">{item.excerpt}</p>
                  <button
                    onClick={() => handlePackage(item.id)}
                    disabled={packagingId === item.id}
                    className={`self-start text-[11px] py-1.5 px-3 flex items-center gap-1.5 rounded-lg border transition-all duration-200 ${
                      packagingId === item.id
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'luxury-button'
                    }`}
                  >
                    {packagingId === item.id ? (
                      <>
                        <Package size={12} />
                        Added to Study Path ✓
                      </>
                    ) : (
                      <>
                        <Package size={12} />
                        Package into Study Path
                      </>
                    )}
                  </button>
                </SovereignCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Source Origin Map */}
        <div className="hidden lg:block lg:w-80 border-l border-sovereign-faintstone px-6 py-6 flex-shrink-0">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={14} className="text-sovereign-stone" />
            <span className="section-header">Source Origin</span>
          </div>

          <div className="relative w-full aspect-[4/3] bg-sovereign-bone rounded-xl overflow-hidden mb-4">
            <svg viewBox="0 0 100 80" className="w-full h-full">
              <rect width="100" height="80" fill="#F8F7F4" />
              {/* Simplified world map dots */}
              {sourceCountries.map((c, i) => (
                <g key={i}>
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={Math.max(1.5, Math.min(3.5, c.count / 50))}
                    fill="#3D2B1F"
                    opacity={0.6}
                  />
                </g>
              ))}
            </svg>
          </div>

          <div className="flex flex-col gap-2">
            {sourceCountries.sort((a, b) => b.count - a.count).slice(0, 6).map((c, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 border-b border-sovereign-faintstone/50">
                <span className="text-[12px] text-sovereign-slate">{c.name}</span>
                <span className="text-[12px] font-mono text-sovereign-brown">{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
