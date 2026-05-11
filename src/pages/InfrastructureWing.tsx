import { motion } from 'framer-motion'
import { Building, MapPin, AlertTriangle, FileText } from 'lucide-react'
import ToolCard from '../components/ToolCard'
import DensityTable from '../components/DensityTable'

const tools = [
  { icon: MapPin, title: 'Zoning Feasibility AI', description: 'Evaluate development proposals against local zoning ordinances and land-use regulations.' },
  { icon: AlertTriangle, title: 'Risk Actuary Tool', description: 'Calculate infrastructure project risk exposure across environmental, financial, and regulatory dimensions.' },
  { icon: FileText, title: 'Blueprint OCR', description: 'Extract structured data from architectural drawings, schematics, and engineering documents.' },
]

const recentActivity = [
  { id: '1', filename: 'NYC_Zoning_Study.pdf', type: 'pdf' as const, domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 15, 2024', source: 'NYC Planning', status: 'Processed' as const },
  { id: '2', filename: 'Bridge_Stress_Analysis.pdf', type: 'pdf' as const, domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 14, 2024', source: 'Arup', status: 'Processed' as const },
  { id: '3', filename: 'Green_Building_Blueprints.dwg', type: 'image' as const, domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 13, 2024', source: 'Foster + Partners', status: 'Pending' as const },
  { id: '4', filename: 'Seismic_Risk_Assessment.pdf', type: 'pdf' as const, domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 12, 2024', source: 'USGS', status: 'Processed' as const },
  { id: '5', filename: 'Transit_Network_AI.pdf', type: 'pdf' as const, domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 11, 2024', source: 'Transport for London', status: 'Queued' as const },
]

export default function InfrastructureWing() {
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
              <Building size={20} className="text-sovereign-brown" />
            </div>
            <div>
              <div className="page-label">INFRASTRUCTURE WING — ARCHITECTURE & RE SUITE</div>
              <h1 className="font-serif text-[32px] text-sovereign-espresso mt-1">Infrastructure Wing</h1>
            </div>
          </div>
          <p className="text-[13px] text-sovereign-stone ml-[52px]">
            Specialized tools for urban planning, risk assessment, and architectural document processing.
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
