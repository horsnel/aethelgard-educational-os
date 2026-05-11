import { motion } from 'framer-motion'
import { Toolbox, FilePlus, ArrowLeftRight, BookOpen, Minimize2 } from 'lucide-react'
import ToolCard from '../components/ToolCard'

const tools = [
  { icon: FilePlus, title: 'PDF Maker', description: 'Create professional PDF documents from templates or raw content.' },
  { icon: ArrowLeftRight, title: 'Document Converter', description: 'Convert between 40+ document formats with formatting preservation.' },
  { icon: BookOpen, title: 'Legal Contract Reader', description: 'Parse and summarize legal contracts with clause extraction.' },
  { icon: Minimize2, title: 'File Optimizer', description: 'Compress and optimize documents, images, and media for storage and sharing.' },
]

export default function UtilityBox() {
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
              <Toolbox size={20} className="text-sovereign-brown" />
            </div>
            <div>
              <div className="page-label">UTILITY BOX — PRODUCTIVITY TOOLS</div>
              <h1 className="font-serif text-[32px] text-sovereign-espresso mt-1">Utility Box</h1>
            </div>
          </div>
          <p className="text-[13px] text-sovereign-stone ml-[52px]">
            Essential productivity tools for document creation, conversion, and optimization.
          </p>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool, i) => (
            <ToolCard key={tool.title} {...tool} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
