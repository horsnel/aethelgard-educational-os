import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SplitPane from '../components/SplitPane'
import {
  ZoomIn, ZoomOut, Download, ChevronLeft, ChevronRight,
  Send, Upload, RefreshCw, Copy, AlertTriangle,
  CheckCircle, MinusCircle, ScanEye,
} from 'lucide-react'

const tabs = [
  'AI Document Analyser',
  'File Converter',
  'Summary Generator',
  'Legal Reader',
  'Medical Scryer',
]

const sampleDoc = `\nIntroduction to Cardiovascular Physiology\n\nThe cardiovascular system represents one of the most vital physiological networks within the human body. Comprising the heart, blood vessels, and blood itself, this system ensures the continuous delivery of oxygen and nutrients to every tissue while simultaneously removing metabolic waste products.\n\n1.1 Structure of the Heart\n\nThe heart is a four-chambered muscular organ positioned within the mediastinum. The right atrium and right ventricle form the pulmonary circuit, while the left atrium and left ventricle constitute the systemic circuit. The interventricular septum provides complete separation between these two circuits.\n\n1.2 Cardiac Cycle\n\nThe cardiac cycle consists of two main phases: systole (contraction) and diastole (relaxation). During systole, the ventricles contract, ejecting blood into the pulmonary artery and aorta. During diastole, the chambers relax and fill with blood from the atria.\n\n1.3 Electrical Conduction\n\nThe sinoatrial (SA) node, located in the right atrium, serves as the natural pacemaker of the heart. Electrical impulses travel through the atrioventricular (AV) node, the bundle of His, and the Purkinje fibers to coordinate ventricular contraction.\n`

const initialChatMessages = [
  { role: 'user' as const, text: 'Summarize the key points about the cardiac cycle.' },
  { role: 'ai' as const, text: 'The cardiac cycle consists of two main phases: systole (contraction) and diastole (relaxation). During systole, the ventricles contract, ejecting blood into the pulmonary artery and aorta. During diastole, the chambers relax and fill with blood from the atria. This continuous cycle ensures efficient blood circulation throughout the body.' },
  { role: 'user' as const, text: 'What is the role of the SA node?' },
  { role: 'ai' as const, text: 'The sinoatrial (SA) node, located in the right atrium, serves as the natural pacemaker of the heart. It generates electrical impulses that initiate each heartbeat, which then travel through the atrioventricular (AV) node, the bundle of His, and the Purkinje fibers to coordinate ventricular contraction.' },
]

const legalClauses = [
  { clause: 'Section 4.2 — Indemnification', risk: 'high', text: 'Party A shall indemnify Party B against all claims...' },
  { clause: 'Section 7.1 — Termination', risk: 'medium', text: 'Either party may terminate this agreement with 30 days...' },
  { clause: 'Section 3.5 — Intellectual Property', risk: 'low', text: 'All intellectual property rights shall remain with...' },
]

const summaries = {
  Short: 'This document introduces cardiovascular physiology, covering the heart\'s structure, the cardiac cycle, and the electrical conduction system.',
  Medium: 'This document provides a comprehensive introduction to cardiovascular physiology, covering the structure of the heart, the cardiac cycle, and the electrical conduction system. The heart is described as a four-chambered muscular organ with separate pulmonary and systemic circuits. The cardiac cycle involves systole (contraction) and diastole (relaxation) phases, while the SA node serves as the natural pacemaker coordinating electrical impulses through the AV node, bundle of His, and Purkinje fibers.',
  Comprehensive: 'This document provides an in-depth introduction to cardiovascular physiology. It begins by describing the cardiovascular system as one of the most vital physiological networks, comprising the heart, blood vessels, and blood. The heart is detailed as a four-chambered muscular organ within the mediastinum, with the right atrium and right ventricle forming the pulmonary circuit and the left atrium and left ventricle constituting the systemic circuit. The cardiac cycle is explained as consisting of systole (contraction) and diastole (relaxation) phases, during which blood is ejected into the pulmonary artery and aorta, then chambers refill from the atria. The electrical conduction system is described, with the sinoatrial (SA) node as the natural pacemaker, generating impulses that travel through the AV node, bundle of His, and Purkinje fibers to coordinate ventricular contraction.',
}

export default function Forge() {
  const [activeTab, setActiveTab] = useState(0)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState(initialChatMessages)
  const [pageNum, setPageNum] = useState(3)
  const [fontSize, setFontSize] = useState(14)
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null)

  // File Converter state
  const [sourceFormat, setSourceFormat] = useState('PDF Document')
  const [targetFormat, setTargetFormat] = useState('Microsoft Word (.docx)')
  const [isConverting, setIsConverting] = useState(false)
  const [conversionComplete, setConversionComplete] = useState(false)

  // Summary Generator state
  const [summaryLength, setSummaryLength] = useState<'Short' | 'Medium' | 'Comprehensive'>('Medium')
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  // Medical Scryer state
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const medicalFileInputRef = useRef<HTMLInputElement>(null)

  const riskColors = {
    high: 'text-red-600',
    medium: 'text-amber-600',
    low: 'text-emerald-600',
  }

  const riskIcons = {
    high: AlertTriangle,
    medium: MinusCircle,
    low: CheckCircle,
  }

  // Chat handlers
  const handleSendChat = () => {
    const text = chatInput.trim()
    if (!text) return

    setChatMessages(prev => [...prev, { role: 'user', text }])
    setChatInput('')

    setTimeout(() => {
      const topic = text.toLowerCase().includes('cardiac') ? 'cardiac cycle'
        : text.toLowerCase().includes('sa node') || text.toLowerCase().includes('pacemaker') ? 'electrical conduction'
        : text.toLowerCase().includes('heart') ? 'heart structure'
        : 'cardiovascular physiology'
      setChatMessages(prev => [...prev, {
        role: 'ai',
        text: `I've analyzed the relevant sections of this document. Based on the content about ${topic}, the key findings indicate that the document provides a thorough overview with clinical relevance. The sections on ${topic} highlight the interconnected nature of cardiovascular function and emphasize the importance of understanding both structural and electrical components.`,
      }])
    }, 1200)
  }

  const handleChatKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendChat()
    }
  }

  // Zoom handlers
  const handleZoomIn = () => setFontSize(prev => Math.min(24, prev + 2))
  const handleZoomOut = () => setFontSize(prev => Math.max(10, prev - 2))

  // Download handler
  const handleDownload = () => {
    setDownloadFeedback('Preparing download...')
    setTimeout(() => setDownloadFeedback(null), 2000)
  }

  // File Converter handler
  const handleConvert = () => {
    setIsConverting(true)
    setConversionComplete(false)
    setTimeout(() => {
      setIsConverting(false)
      setConversionComplete(true)
    }, 2000)
  }

  // Summary handlers
  const handleRegenerate = () => {
    setIsRegenerating(true)
    setTimeout(() => setIsRegenerating(false), 1500)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(summaries[summaryLength])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Medical Scryer handlers
  const handleDropZoneClick = () => {
    medicalFileInputRef.current?.click()
  }

  const handleMedicalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadedFile(file.name)
    setIsAnalyzing(true)
    setAnalysisResult(null)
    setTimeout(() => {
      setIsAnalyzing(false)
      setAnalysisResult('Analysis Complete: Chest X-ray — No acute findings detected. Cardiovascular silhouette within normal limits. Lung fields clear bilaterally. No pleural effusion or pneumothorax identified.')
    }, 2000)
  }

  const LeftPane = () => (
    <div className="h-full flex flex-col bg-white">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-sovereign-faintstone">
        <div>
          <h2 className="text-[16px] font-medium text-sovereign-espresso">Cardiovascular_Primer.pdf</h2>
          <p className="text-[11px] text-sovereign-stone mt-0.5">Medical / Cardiology / Textbooks</p>
        </div>
        <div className="flex items-center gap-1 relative">
          <button onClick={handleZoomIn} className="p-2 rounded-lg hover:bg-sovereign-bone transition-colors" aria-label="Zoom in"><ZoomIn size={18} className="text-sovereign-stone" /></button>
          <button onClick={handleZoomOut} className="p-2 rounded-lg hover:bg-sovereign-bone transition-colors" aria-label="Zoom out"><ZoomOut size={18} className="text-sovereign-stone" /></button>
          <button onClick={handleDownload} className="p-2 rounded-lg hover:bg-sovereign-bone transition-colors" aria-label="Download"><Download size={18} className="text-sovereign-stone" /></button>
          {downloadFeedback && (
            <span className="absolute -bottom-6 right-0 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded whitespace-nowrap">
              {downloadFeedback}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-8">
        <pre className="font-sans leading-relaxed text-sovereign-espresso whitespace-pre-wrap" style={{ fontSize }}>
          {sampleDoc}
        </pre>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-sovereign-faintstone">
        <div className="flex items-center gap-2">
          <button onClick={() => setPageNum(Math.max(1, pageNum - 1))} className="p-1.5 rounded hover:bg-sovereign-bone transition-colors">
            <ChevronLeft size={16} className="text-sovereign-stone" />
          </button>
          <span className="text-[12px] text-sovereign-stone">Page {pageNum} of 47</span>
          <button onClick={() => setPageNum(Math.min(47, pageNum + 1))} className="p-1.5 rounded hover:bg-sovereign-bone transition-colors">
            <ChevronRight size={16} className="text-sovereign-stone" />
          </button>
        </div>
        <div className="w-48 h-1 bg-sovereign-faintstone rounded-full overflow-hidden">
          <div className="h-full bg-sovereign-brown rounded-full transition-all duration-300" style={{ width: `${(pageNum / 47) * 100}%` }} />
        </div>
      </div>
    </div>
  )

  const RightPane = () => (
    <div className="h-full flex flex-col bg-sovereign-espresso">
      {/* Tab Bar */}
      <div role="tablist" className="flex items-center border-b border-white/10 overflow-x-auto no-scrollbar">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === i}
            onClick={() => setActiveTab(i)}
            className={`
              px-4 py-3 text-[11px] font-medium uppercase tracking-[0.06em] whitespace-nowrap
              transition-colors duration-200 border-b-2
              ${activeTab === i
                ? 'text-white border-white'
                : 'text-sovereign-stone border-transparent hover:text-sovereign-boneoverlay'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div role="tabpanel" className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="p-5"
          >
            {activeTab === 0 && (
              <div className="flex flex-col h-full">
                {/* Chat Messages */}
                <div className="flex-1 space-y-4 mb-4 max-h-[50vh] overflow-y-auto">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] px-4 py-3 rounded-xl text-[13px] leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-sovereign-brown text-white'
                          : 'bg-sovereign-bone text-sovereign-espresso'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/10">
                  <input
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={handleChatKeyDown}
                    placeholder="Ask about this document..."
                    className="flex-1 bg-transparent text-white text-[13px] placeholder:text-sovereign-stone outline-none border border-white/20 rounded-lg px-4 py-2.5 focus:border-white/40 transition-colors"
                  />
                  <button onClick={handleSendChat} className="p-2.5 bg-sovereign-brown rounded-lg hover:bg-sovereign-espresso transition-colors border border-white/10">
                    <Send size={16} className="text-white" />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div className="space-y-4">
                <h3 className="text-white text-[14px] font-medium">Convert Document</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] text-sovereign-stone uppercase tracking-[0.06em] mb-1.5 block">Source Format</label>
                    <select
                      value={sourceFormat}
                      onChange={e => { setSourceFormat(e.target.value); setConversionComplete(false) }}
                      className="w-full bg-sovereign-brown text-white text-[13px] border border-white/20 rounded-lg px-3 py-2.5 outline-none"
                    >
                      <option>PDF Document</option>
                      <option>Microsoft Word (.docx)</option>
                      <option>Plain Text (.txt)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] text-sovereign-stone uppercase tracking-[0.06em] mb-1.5 block">Target Format</label>
                    <select
                      value={targetFormat}
                      onChange={e => { setTargetFormat(e.target.value); setConversionComplete(false) }}
                      className="w-full bg-sovereign-brown text-white text-[13px] border border-white/20 rounded-lg px-3 py-2.5 outline-none"
                    >
                      <option>Microsoft Word (.docx)</option>
                      <option>PDF Document</option>
                      <option>EPUB eBook</option>
                      <option>Markdown (.md)</option>
                    </select>
                  </div>
                  <button
                    onClick={handleConvert}
                    disabled={isConverting}
                    className="luxury-button w-full mt-2 disabled:opacity-60"
                  >
                    {isConverting ? 'Converting...' : 'Convert File'}
                  </button>
                  {conversionComplete && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center"
                    >
                      <CheckCircle size={20} className="text-emerald-400 mx-auto mb-2" />
                      <p className="text-[13px] text-white font-medium mb-2">Conversion Complete</p>
                      <p className="text-[11px] text-sovereign-stone mb-3">{sourceFormat} → {targetFormat}</p>
                      <button
                        onClick={() => setDownloadFeedback('Preparing download...')}
                        className="luxury-button text-[11px] py-1.5 px-3 flex items-center gap-1.5 mx-auto"
                      >
                        <Download size={12} /> Download Converted File
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 2 && (
              <div className="space-y-4">
                <h3 className="text-white text-[14px] font-medium">Document Summary</h3>
                <div className="flex items-center gap-3 mb-3">
                  {(['Short', 'Medium', 'Comprehensive'] as const).map(len => (
                    <button
                      key={len}
                      onClick={() => setSummaryLength(len)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-medium uppercase tracking-[0.06em] border transition-colors ${
                        summaryLength === len
                          ? 'bg-white text-sovereign-espresso border-white'
                          : 'bg-sovereign-brown text-white border-white/10 hover:bg-sovereign-espresso'
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
                <div className="bg-sovereign-bone rounded-xl p-4">
                  {isRegenerating ? (
                    <div className="flex items-center justify-center py-4">
                      <RefreshCw size={16} className="text-sovereign-stone animate-spin" />
                      <span className="ml-2 text-[13px] text-sovereign-stone">Regenerating...</span>
                    </div>
                  ) : (
                    <p className="text-[13px] text-sovereign-espresso leading-relaxed">
                      {summaries[summaryLength]}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={handleRegenerate} className="flex items-center gap-1.5 text-[11px] text-sovereign-stone hover:text-white transition-colors">
                    <RefreshCw size={12} /> Regenerate
                  </button>
                  <button onClick={handleCopy} className="flex items-center gap-1.5 text-[11px] text-sovereign-stone hover:text-white transition-colors">
                    <Copy size={12} /> {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 3 && (
              <div className="space-y-4">
                <h3 className="text-white text-[14px] font-medium">Clause Analysis</h3>
                <div className="space-y-3">
                  {legalClauses.map((c, i) => {
                    const RiskIcon = riskIcons[c.risk as keyof typeof riskIcons]
                    return (
                      <div key={i} className="bg-sovereign-brown rounded-xl p-4 border border-white/10">
                        <div className="flex items-center gap-2 mb-2">
                          <RiskIcon size={14} className={riskColors[c.risk as keyof typeof riskColors]} />
                          <span className="text-[12px] text-white font-medium">{c.clause}</span>
                        </div>
                        <p className="text-[12px] text-sovereign-stone">{c.text}</p>
                      </div>
                    )
                  })}
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span className="text-[11px] text-sovereign-stone">High Risk</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-[11px] text-sovereign-stone">Medium</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[11px] text-sovereign-stone">Low</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 4 && (
              <div className="space-y-4">
                <h3 className="text-white text-[14px] font-medium">Medical Image Analysis</h3>
                <input
                  ref={medicalFileInputRef}
                  type="file"
                  className="hidden"
                  accept=".dcm,.png,.jpg,.jpeg"
                  onChange={handleMedicalFileChange}
                />
                <div
                  onClick={handleDropZoneClick}
                  className="border-2 border-dashed border-white/30 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-white/50 transition-colors"
                >
                  {uploadedFile ? (
                    <>
                      <ScanEye size={32} className="text-sovereign-brown mb-3" />
                      <p className="text-[13px] text-white mb-1">{uploadedFile}</p>
                      {isAnalyzing ? (
                        <p className="text-[11px] text-emerald-400 animate-pulse">Analyzing...</p>
                      ) : analysisResult ? (
                        <p className="text-[11px] text-emerald-400">Analysis complete</p>
                      ) : (
                        <p className="text-[11px] text-sovereign-stone">Click to upload a different image</p>
                      )}
                    </>
                  ) : (
                    <>
                      <Upload size={32} className="text-sovereign-stone mb-3" />
                      <p className="text-[13px] text-white mb-1">Drop medical image or click to browse</p>
                      <p className="text-[11px] text-sovereign-stone">Supports DICOM, PNG, JPEG</p>
                    </>
                  )}
                </div>
                {analysisResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle size={14} className="text-emerald-400" />
                      <span className="text-[12px] font-medium text-white">Analysis Result</span>
                    </div>
                    <p className="text-[12px] text-sovereign-stone leading-relaxed">{analysisResult}</p>
                  </motion.div>
                )}
                <div className="flex items-center gap-2 pt-2">
                  <ScanEye size={14} className="text-sovereign-stone" />
                  <span className="text-[11px] text-sovereign-stone">AI-powered anatomical analysis and annotation</span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <SplitPane left={<LeftPane />} right={<RightPane />} />
    </motion.div>
  )
}
