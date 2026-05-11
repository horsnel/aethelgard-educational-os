import { useState } from 'react'
import { FileText, FileSpreadsheet, FileImage, FileCode, MoreHorizontal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FileItem {
  id: string
  filename: string
  type: 'pdf' | 'doc' | 'sheet' | 'image' | 'code'
  domain: string
  domainColor: string
  dateAdded: string
  source: string
  status: 'Processed' | 'Pending' | 'Queued'
}

interface DensityTableProps {
  files: FileItem[]
  selectable?: boolean
  onSelect?: (ids: string[]) => void
  onDeleteFiles?: (ids: string[]) => void
}

const typeIcons = {
  pdf: FileText,
  doc: FileText,
  sheet: FileSpreadsheet,
  image: FileImage,
  code: FileCode,
}

const statusColors = {
  Processed: 'bg-emerald-500',
  Pending: 'bg-amber-500',
  Queued: 'bg-sovereign-stone',
}

export default function DensityTable({ files, selectable = false, onSelect, onDeleteFiles }: DensityTableProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [actionFeedback, setActionFeedback] = useState<string | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)

  const toggleSelect = (id: string) => {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
    onSelect?.(Array.from(next))
  }

  const toggleAll = () => {
    const next = selected.size === files.length ? new Set<string>() : new Set(files.map(f => f.id))
    setSelected(next)
    onSelect?.(Array.from(next))
  }

  const showFeedback = (msg: string) => {
    setActionFeedback(msg)
    setTimeout(() => setActionFeedback(null), 3000)
  }

  const handleAnalyze = () => {
    showFeedback(`Analysis started for ${selected.size} files`)
  }

  const handleDownload = () => {
    showFeedback('Preparing download...')
  }

  const handleDelete = () => {
    const count = selected.size
    onDeleteFiles?.(Array.from(selected))
    setSelected(new Set())
    showFeedback(`${count} file${count > 1 ? 's' : ''} deleted`)
  }

  return (
    <div>
      <table className="density-table w-full">
        <thead>
          <tr>
            {selectable && (
              <th className="w-10">
                <input
                  type="checkbox"
                  checked={selected.size === files.length && files.length > 0}
                  onChange={toggleAll}
                  aria-label="Select all files"
                  className="w-4 h-4 rounded border-sovereign-stone accent-sovereign-brown cursor-pointer"
                />
              </th>
            )}
            <th>Filename</th>
            <th>Domain</th>
            <th>Date Added</th>
            <th>Source</th>
            <th>Status</th>
            <th className="w-10"></th>
          </tr>
        </thead>
        <tbody>
          {files.map((file, idx) => {
            const Icon = typeIcons[file.type]
            const isSelected = selected.has(file.id)
            return (
              <motion.tr
                key={file.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`${isSelected ? 'bg-sovereign-bone' : ''} transition-colors`}
              >
                {selectable && (
                  <td>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(file.id)}
                      aria-label={`Select ${file.filename}`}
                      className="w-4 h-4 rounded border-sovereign-stone accent-sovereign-brown cursor-pointer"
                    />
                  </td>
                )}
                <td>
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} className="text-sovereign-stone" />
                    <span className="text-[13px] text-sovereign-espresso">{file.filename}</span>
                  </div>
                </td>
                <td>
                  <span
                    className="inline-flex px-2.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-[0.04em]"
                    style={{ backgroundColor: file.domainColor + '18', color: file.domainColor }}
                  >
                    {file.domain}
                  </span>
                </td>
                <td className="text-[12px] text-sovereign-stone">{file.dateAdded}</td>
                <td className="text-[12px] text-sovereign-stone">{file.source}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${statusColors[file.status]}`} />
                    <span className="sr-only">{file.status}</span>
                    <span className="text-[12px] text-sovereign-slate">{file.status}</span>
                  </div>
                </td>
                <td className="relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === file.id ? null : file.id)}
                    className="p-1 rounded hover:bg-sovereign-bone transition-colors"
                    aria-label={`More actions for ${file.filename}`}
                  >
                    <MoreHorizontal size={14} className="text-sovereign-stone" />
                  </button>
                  <AnimatePresence>
                    {openMenuId === file.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.1 }}
                        className="absolute right-0 top-full mt-1 bg-white border border-sovereign-stone/20 rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.12)] py-1 z-50 min-w-[160px]"
                      >
                        <button
                          onClick={() => { setOpenMenuId(null) }}
                          className="w-full text-left px-3 py-2 text-[12px] text-sovereign-espresso hover:bg-sovereign-bone transition-colors"
                        >
                          Open in Forge
                        </button>
                        <button
                          onClick={() => { setOpenMenuId(null); showFeedback('Preparing download...') }}
                          className="w-full text-left px-3 py-2 text-[12px] text-sovereign-espresso hover:bg-sovereign-bone transition-colors"
                        >
                          Download
                        </button>
                        <button
                          onClick={() => {
                            setOpenMenuId(null)
                            onDeleteFiles?.([file.id])
                            showFeedback('1 file deleted')
                          }}
                          className="w-full text-left px-3 py-2 text-[12px] text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>

      {/* Action feedback */}
      <AnimatePresence>
        {actionFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-4 text-[12px] font-medium text-sovereign-brown bg-sovereign-bone px-4 py-2 rounded-lg inline-block"
          >
            {actionFeedback}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectable && selected.size > 0 && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-6 left-[88px] right-6 bg-white border border-sovereign-stone/20 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] px-6 py-4 flex items-center gap-4 z-40"
          >
            <span className="text-[13px] text-sovereign-slate">
              <strong>{selected.size}</strong> selected
            </span>
            <div className="flex-1" />
            <button onClick={handleAnalyze} className="luxury-button text-[11px] py-2 px-4">
              Analyze Selection
            </button>
            <button onClick={handleDownload} className="text-[11px] font-medium uppercase tracking-[0.06em] text-sovereign-slate border border-sovereign-stone/30 rounded-lg px-4 py-2 hover:bg-sovereign-bone transition-colors">
              Download
            </button>
            <button onClick={handleDelete} className="text-[11px] font-medium uppercase tracking-[0.06em] text-sovereign-stone hover:text-red-600 transition-colors px-2 py-2">
              Delete
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
