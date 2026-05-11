import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import { Search, Upload, Sparkles } from 'lucide-react'
import DensityTable from '../components/DensityTable'

interface VaultFile {
  id: string
  filename: string
  type: 'pdf' | 'doc' | 'sheet' | 'image' | 'code'
  domain: string
  domainColor: string
  dateAdded: string
  source: string
  status: 'Processed' | 'Pending' | 'Queued'
}

const initialVaultFiles: VaultFile[] = [
  { id: '1', filename: 'Cardiology_Primer.pdf', type: 'pdf', domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 15, 2024', source: 'Harvard Medical', status: 'Processed' },
  { id: '2', filename: 'Contract_Law_Reform.docx', type: 'doc', domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 14, 2024', source: 'Oxford University', status: 'Processed' },
  { id: '3', filename: 'Market_Analysis_Q3.xlsx', type: 'sheet', domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 13, 2024', source: 'MIT Sloan', status: 'Pending' },
  { id: '4', filename: 'Urban_Planning_AI.pdf', type: 'pdf', domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 12, 2024', source: 'TU Delft', status: 'Processed' },
  { id: '5', filename: 'Neuro_Rehab_Study.pdf', type: 'pdf', domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 11, 2024', source: 'Johns Hopkins', status: 'Queued' },
  { id: '6', filename: 'Arbitration_Cases.docx', type: 'doc', domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 10, 2024', source: 'LSE', status: 'Processed' },
  { id: '7', filename: 'Carbon_Credit_2025.pdf', type: 'pdf', domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 9, 2024', source: 'Cambridge', status: 'Pending' },
  { id: '8', filename: 'Smart_Grid_Arch.png', type: 'image', domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 8, 2024', source: 'ETH Zurich', status: 'Processed' },
  { id: '9', filename: 'Pharma_Genomics.pdf', type: 'pdf', domain: 'Medical', domainColor: '#C0392B', dateAdded: 'Dec 7, 2024', source: 'Mayo Clinic', status: 'Processed' },
  { id: '10', filename: 'Trading_Algorithms.py', type: 'code', domain: 'Financial', domainColor: '#1E8449', dateAdded: 'Dec 6, 2024', source: 'Internal', status: 'Processed' },
  { id: '11', filename: 'Zoning_Ordinances_NY.pdf', type: 'pdf', domain: 'Infrastructure', domainColor: '#2874A6', dateAdded: 'Dec 5, 2024', source: 'NYC Planning', status: 'Queued' },
  { id: '12', filename: 'IP_Rights_Framework.docx', type: 'doc', domain: 'Legal', domainColor: '#3D2B1F', dateAdded: 'Dec 4, 2024', source: 'Stanford Law', status: 'Processed' },
]

export default function Vault() {
  const [searchQuery, setSearchQuery] = useState('')
  const [vectorSearch, setVectorSearch] = useState(false)
  const [vaultFiles, setVaultFiles] = useState<VaultFile[]>(initialVaultFiles)
  const [uploadNotification, setUploadNotification] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filtered = vaultFiles.filter(f =>
    f.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.source.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const newFiles: VaultFile[] = Array.from(files).map((file, i) => ({
      id: `upload-${Date.now()}-${i}`,
      filename: file.name,
      type: file.name.endsWith('.pdf') ? 'pdf' as const
        : file.name.endsWith('.docx') || file.name.endsWith('.doc') ? 'doc' as const
        : file.name.endsWith('.xlsx') || file.name.endsWith('.xls') ? 'sheet' as const
        : file.name.endsWith('.png') || file.name.endsWith('.jpg') ? 'image' as const
        : 'code' as const,
      domain: 'General',
      domainColor: '#4A4A4A',
      dateAdded: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      source: 'Upload',
      status: 'Queued' as const,
    }))

    setVaultFiles(prev => [...newFiles, ...prev])
    setUploadNotification(`${files.length} file${files.length > 1 ? 's' : ''} uploaded`)
    setTimeout(() => setUploadNotification(null), 3000)

    // Reset the input
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleDeleteFiles = (ids: string[]) => {
    setVaultFiles(prev => prev.filter(f => !ids.includes(f.id)))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full overflow-y-auto"
    >
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Header */}
      <div className="sticky top-0 bg-white z-10 border-b border-sovereign-faintstone px-8 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="page-label mb-1">THE VAULT — PERSONAL LIBRARY</div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <Sparkles size={14} className={vectorSearch ? 'text-sovereign-brown' : 'text-sovereign-stone'} />
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-sovereign-stone">Search by meaning</span>
              <button
                onClick={() => setVectorSearch(!vectorSearch)}
                aria-label="Toggle semantic search"
                className={`rounded-full transition-colors duration-200 ${vectorSearch ? 'bg-sovereign-brown' : 'bg-sovereign-stone/30'}`}
                style={{ width: 36, height: 20 }}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white transition-all duration-200 ${vectorSearch ? 'ml-[19px]' : 'ml-[3px]'}`} />
              </button>
            </label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sovereign-stone" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search files..."
                className="w-full md:w-72 bg-sovereign-parchment text-[13px] text-sovereign-espresso placeholder:text-sovereign-stone rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-sovereign-brown/20 transition-all"
              />
            </div>
            <button onClick={handleUploadClick} className="luxury-button flex items-center gap-2">
              <Upload size={14} />
              Upload
            </button>
          </div>
        </div>
        {uploadNotification && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 text-[12px] font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg inline-block"
          >
            {uploadNotification}
          </motion.div>
        )}
      </div>

      <div className="px-8 py-6">
        <DensityTable files={filtered} selectable onSelect={() => {}} onDeleteFiles={handleDeleteFiles} />
      </div>
    </motion.div>
  )
}
