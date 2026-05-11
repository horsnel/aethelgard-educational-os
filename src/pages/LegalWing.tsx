import { motion } from 'framer-motion'
import { Scale, GitBranch, MessageSquare } from 'lucide-react'
import ToolCard from '../components/ToolCard'
import DensityTable from '../components/DensityTable'

const tools = [
  { icon: Scale, title: 'Clause Stress-Tester', description: 'Analyze contract clauses against jurisdictional precedents. Identify weaknesses and proposed amendments.' },
  { icon: GitBranch, title: 'Precedent Mapper', description: 'Visualize case law relationships and precedent hierarchies across jurisdictions.' },
  { icon: MessageSquare, title: 'Moot Court AI Agent', description: 'Practice oral arguments with an AI judge that challenges your reasoning and cites relevant case law.' },
]

const recentActivity = [
  { id: '1', filename: 'NDA_Template_v3.docx', type: 'doc' as const, domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 15, 2024', source: 'Internal', status: 'Processed' as const },
  { id: '2', filename: 'Employment_Contract.pdf', type: 'pdf' as const, domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 14, 2024', source: 'Client', status: 'Pending' as const },
  { id: '3', filename: 'IP_Assignment.docx', type: 'doc' as const, domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 13, 2024', source: 'Stanford Law', status: 'Processed' as const },
  { id: '4', filename: 'Merger_Agreement.pdf', type: 'pdf' as const, domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 12, 2024', source: 'DLA Piper', status: 'Queued' as const },
  { id: '5', filename: 'Terms_of_Service.pdf', type: 'pdf' as const, domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 11, 2024', source: 'Internal', status: 'Processed' as const },
]

export default function LegalWing() {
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
              <Scale size={20} className="text-sovereign-brown" />
            </div>
            <div>
              <div className="page-label">LEGAL WING — LAW-TECH SUITE</div>
              <h1 className="font-serif text-[32px] text-sovereign-espresso mt-1">Legal Wing</h1>
            </div>
          </div>
          <p className="text-[13px] text-sovereign-stone ml-[52px]">
            Advanced legal analysis tools for contract review, precedent research, and litigation preparation.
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
