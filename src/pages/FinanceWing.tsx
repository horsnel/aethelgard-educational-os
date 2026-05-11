import { motion } from 'framer-motion'
import { TrendingUp, ShieldAlert, Calculator, BarChart3 } from 'lucide-react'
import ToolCard from '../components/ToolCard'
import DensityTable from '../components/DensityTable'

const tools = [
  { icon: ShieldAlert, title: 'Fraud Sandbox', description: 'Simulate and detect financial fraud patterns in realistic transaction datasets.' },
  { icon: Calculator, title: 'Tax Compliance Engine', description: 'Multi-jurisdictional tax calculation engine with real-time regulation updates.' },
  { icon: BarChart3, title: 'Market Synthesizer', description: 'Aggregate and correlate market signals across global exchanges and news sources.' },
]

const recentActivity = [
  { id: '1', filename: 'Q4_Fraud_Report.pdf', type: 'pdf' as const, domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 15, 2024', source: 'Internal', status: 'Processed' as const },
  { id: '2', filename: 'EU_Tax_Framework.xlsx', type: 'sheet' as const, domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 14, 2024', source: 'Deloitte', status: 'Processed' as const },
  { id: '3', filename: 'Market_Volatility_Analysis.pdf', type: 'pdf' as const, domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 13, 2024', source: 'Goldman Sachs', status: 'Pending' as const },
  { id: '4', filename: 'Trading_Algo_v2.py', type: 'code' as const, domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 12, 2024', source: 'Internal', status: 'Processed' as const },
  { id: '5', filename: 'Carbon_Credits_2025.pdf', type: 'pdf' as const, domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 11, 2024', source: 'Cambridge', status: 'Queued' as const },
]

export default function FinanceWing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full overflow-y-auto"
    >
      <div className="px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-sovereign-brown/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-sovereign-brown" />
            </div>
            <div>
              <div className="page-label">FINANCE WING — FINANCE-TECH SUITE</div>
              <h1 className="font-serif text-[32px] text-sovereign-espresso mt-1">Finance Wing</h1>
            </div>
          </div>
          <p className="text-[13px] text-sovereign-stone ml-[52px]">
            Professional-grade financial tools for fraud detection, tax compliance, and market analysis.
          </p>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {tools.map((tool, i) => (
            <ToolCard key={tool.title} {...tool} delay={i * 0.08} />
          ))}
        </div>

        {/* Recent Activity */}
        <div>
          <div className="section-header mb-4">Recent Activity</div>
          <DensityTable files={recentActivity} />
        </div>
      </div>
    </motion.div>
  )
}
