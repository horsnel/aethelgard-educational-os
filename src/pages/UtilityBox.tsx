import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Toolbox, FilePlus, ArrowLeftRight, BookOpen, Minimize2 } from 'lucide-react'
import ToolCard from '../components/ToolCard'
import { AudioListenerIcon } from './AudioLab'

const tools = [
  { icon: FilePlus, title: 'PDF Maker', description: 'Create professional PDF documents from templates or raw content.' },
  { icon: ArrowLeftRight, title: 'Document Converter', description: 'Convert between 40+ document formats with formatting preservation.' },
  { icon: BookOpen, title: 'Legal Contract Reader', description: 'Parse and summarize legal contracts with clause extraction.' },
  { icon: Minimize2, title: 'File Optimizer', description: 'Compress and optimize documents, images, and media for storage and sharing.' },
]

export default function UtilityBox() {
  const navigate = useNavigate()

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

        {/* Featured: Audio Lab — bigger card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          onClick={() => navigate('/audio')}
          className="mb-8 bg-gradient-to-br from-sovereign-brown to-sovereign-espresso rounded-2xl p-8 cursor-pointer
            transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(61,43,31,0.2)]
            flex items-center gap-8 group"
        >
          <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
            <AudioListenerIcon size={96} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-sovereign-boneoverlay mb-2">Featured Tool</div>
            <h2 className="text-[24px] font-serif text-white leading-snug mb-2">Audio Lab — Listening Studio</h2>
            <p className="text-[13px] text-sovereign-boneoverlay leading-relaxed mb-4">
              Listen to lectures, audiobooks, and educational content from world-class institutions. Features AI transcription, variable speed playback, and offline downloads — optimized for low-bandwidth environments in developing regions.
            </p>
            <span className="inline-flex items-center gap-2 luxury-button border-white/20">
              Open Audio Lab
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M2 7H12M12 7L7 2M12 7L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </motion.div>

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
