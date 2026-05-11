import { motion } from 'framer-motion'
import { Stethoscope, FlaskConical, ScanEye, UserRound } from 'lucide-react'
import ToolCard from '../components/ToolCard'
import DensityTable from '../components/DensityTable'

const tools = [
  { icon: FlaskConical, title: 'Bio-Logic Simulator', description: 'Interactive physiological simulations for pharmacology and pathology education.' },
  { icon: ScanEye, title: 'Anatomy Scryer', description: 'Upload medical imaging for AI-assisted anatomical analysis and annotation.' },
  { icon: UserRound, title: 'Virtual Patient', description: 'Chat-based clinical case simulator with realistic patient presentations and diagnostic reasoning.' },
]

const recentActivity = [
  { id: '1', filename: 'Cardiac_MRI_Scan.dcm', type: 'image' as const, domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 15, 2024', source: 'Mayo Clinic', status: 'Processed' as const },
  { id: '2', filename: 'Pharmacology_Review.pdf', type: 'pdf' as const, domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 14, 2024', source: 'Harvard Med', status: 'Processed' as const },
  { id: '3', filename: 'Patient_Case_047.pdf', type: 'pdf' as const, domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 13, 2024', source: 'Johns Hopkins', status: 'Pending' as const },
  { id: '4', filename: 'Anatomy_Atlas.pdf', type: 'pdf' as const, domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 12, 2024', source: 'Internal', status: 'Processed' as const },
  { id: '5', filename: 'Pathology_Slides.zip', type: 'code' as const, domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 11, 2024', source: 'Cleveland Clinic', status: 'Queued' as const },
]

export default function MedicalWing() {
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
              <Stethoscope size={20} className="text-sovereign-brown" />
            </div>
            <div>
              <div className="page-label">MEDICAL WING — MED-TECH SUITE</div>
              <h1 className="font-serif text-[32px] text-sovereign-espresso mt-1">Medical Wing</h1>
            </div>
          </div>
          <p className="text-[13px] text-sovereign-stone ml-[52px]">
            Comprehensive medical education tools including simulators, imaging analysis, and clinical case studies.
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
