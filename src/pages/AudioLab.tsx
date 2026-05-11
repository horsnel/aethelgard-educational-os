import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  ListMusic, Repeat, Shuffle, Mic, Download,
} from 'lucide-react'

// Brand-colored audio listener SVG icon
export const AudioListenerIcon = ({ size = 56 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="28" fill="#3D2B1F" />
    <circle cx="28" cy="28" r="11" fill="white" />
    <circle cx="28" cy="28" r="4" fill="#3D2B1F" />
    <path d="M18 14.5 Q28 6 38 14.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M13 20 Q28 4 43 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <rect x="25" y="38" width="6" height="8" rx="3" fill="white" />
    <path d="M22 44 Q28 48 34 44" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
)

// Small version for sidebar / command bar
export const AudioListenerIconSmall = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="28" fill="currentColor" />
    <circle cx="28" cy="28" r="11" fill="white" />
    <circle cx="28" cy="28" r="4" fill="currentColor" />
    <path d="M18 14.5 Q28 6 38 14.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M13 20 Q28 4 43 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <rect x="25" y="38" width="6" height="8" rx="3" fill="white" />
    <path d="M22 44 Q28 48 34 44" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
)

const sampleTracks = [
  { id: '1', title: 'Cardiovascular Physiology — Lecture 7', source: 'Harvard Medical School', duration: '47:22', domain: 'Medical' },
  { id: '2', title: 'Contract Law: Key Precedents Review', source: 'Oxford University', duration: '1:12:05', domain: 'Legal' },
  { id: '3', title: 'Market Microstructure & Trading Algorithms', source: 'MIT Sloan', duration: '58:40', domain: 'Financial' },
  { id: '4', title: 'Sustainable Infrastructure Planning', source: 'TU Delft', duration: '35:18', domain: 'Infrastructure' },
  { id: '5', title: 'Neural Pathways in Rehabilitation', source: 'Johns Hopkins', duration: '42:55', domain: 'Medical' },
  { id: '6', title: 'International Arbitration: Landmark Cases', source: 'London School of Economics', duration: '1:05:30', domain: 'Legal' },
  { id: '7', title: 'Carbon Markets & Green Finance', source: 'Cambridge University', duration: '51:12', domain: 'Financial' },
  { id: '8', title: 'Smart Grid Architecture Deep Dive', source: 'ETH Zurich', duration: '39:45', domain: 'Infrastructure' },
]

const domainColors: Record<string, string> = {
  Medical: '#C0392B',
  Legal: '#3D2B1F',
  Financial: '#1E8449',
  Infrastructure: '#2874A6',
}

export default function AudioLab() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [progress, setProgress] = useState(32)
  const [volume, setVolume] = useState(75)
  const [isMuted, setIsMuted] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [speed, setSpeed] = useState(1)
  const progressRef = useRef<HTMLDivElement>(null)

  const track = sampleTracks[currentTrack]

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return
    const rect = progressRef.current.getBoundingClientRect()
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    setProgress(Math.max(0, Math.min(100, pct)))
  }

  const handlePrev = () => {
    setCurrentTrack(prev => (prev > 0 ? prev - 1 : sampleTracks.length - 1))
    setProgress(0)
  }

  const handleNext = () => {
    setCurrentTrack(prev => (prev < sampleTracks.length - 1 ? prev + 1 : 0))
    setProgress(0)
  }

  const formatTime = (pct: number, duration: string) => {
    const parts = duration.split(':').map(Number)
    const totalSeconds = (parts[0] * 3600) + (parts[1] * 60) + (parts[2] || 0)
    const currentSeconds = Math.floor(totalSeconds * (pct / 100))
    const h = Math.floor(currentSeconds / 3600)
    const m = Math.floor((currentSeconds % 3600) / 60)
    const s = currentSeconds % 60
    return h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${m}:${String(s).padStart(2, '0')}`
  }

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
          <div className="flex items-center gap-4 mb-2">
            <AudioListenerIcon size={64} />
            <div>
              <div className="page-label">AUDIO LAB — LISTENING STUDIO</div>
              <h1 className="font-serif text-[32px] text-sovereign-espresso mt-1">Audio Lab</h1>
            </div>
          </div>
          <p className="text-[13px] text-sovereign-stone ml-[80px]">
            Listen to lectures, audiobooks, and educational content from world institutions. Optimized for low-bandwidth environments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Now Playing — large featured card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-sovereign-stone/20 shadow-sovereign overflow-hidden">
              {/* Album art area */}
              <div className="relative bg-gradient-to-br from-sovereign-brown to-sovereign-espresso px-8 py-10">
                <div className="flex items-center gap-6">
                  <div className="w-28 h-28 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-sm border border-white/20">
                    <AudioListenerIcon size={80} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className="inline-flex px-2.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-[0.04em] mb-3"
                      style={{
                        backgroundColor: (domainColors[track.domain] || '#3D2B1F') + '30',
                        color: 'white',
                      }}
                    >
                      {track.domain}
                    </span>
                    <h2 className="text-[22px] font-serif text-white leading-snug mb-1">{track.title}</h2>
                    <p className="text-[13px] text-sovereign-boneoverlay">{track.source}</p>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="px-8 pt-6">
                <div
                  ref={progressRef}
                  onClick={handleProgressClick}
                  className="w-full h-1.5 bg-sovereign-faintstone rounded-full cursor-pointer group"
                >
                  <div
                    className="h-full bg-sovereign-brown rounded-full relative transition-all duration-150 group-hover:bg-sovereign-espresso"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-sovereign-brown opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] text-sovereign-stone font-mono">{formatTime(progress, track.duration)}</span>
                  <span className="text-[11px] text-sovereign-stone font-mono">{track.duration}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShuffle(!shuffle)}
                    className={`p-2 rounded-lg transition-colors ${shuffle ? 'text-sovereign-brown bg-sovereign-bone' : 'text-sovereign-stone hover:text-sovereign-espresso'}`}
                    aria-label="Shuffle"
                  >
                    <Shuffle size={16} />
                  </button>
                  <button onClick={handlePrev} className="p-2 rounded-lg text-sovereign-stone hover:text-sovereign-espresso transition-colors" aria-label="Previous track">
                    <SkipBack size={18} />
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 rounded-full bg-sovereign-brown text-white flex items-center justify-center hover:bg-sovereign-espresso transition-colors shadow-sovereign-hover"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                  </button>
                  <button onClick={handleNext} className="p-2 rounded-lg text-sovereign-stone hover:text-sovereign-espresso transition-colors" aria-label="Next track">
                    <SkipForward size={18} />
                  </button>
                  <button
                    onClick={() => setRepeat(!repeat)}
                    className={`p-2 rounded-lg transition-colors ${repeat ? 'text-sovereign-brown bg-sovereign-bone' : 'text-sovereign-stone hover:text-sovereign-espresso'}`}
                    aria-label="Repeat"
                  >
                    <Repeat size={16} />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  {/* Speed control */}
                  <div className="flex items-center gap-1">
                    {[0.5, 1, 1.25, 1.5, 2].map(s => (
                      <button
                        key={s}
                        onClick={() => setSpeed(s)}
                        className={`px-2 py-1 rounded text-[10px] font-mono font-medium transition-colors ${
                          speed === s
                            ? 'bg-sovereign-brown text-white'
                            : 'text-sovereign-stone hover:bg-sovereign-bone'
                        }`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>

                  {/* Volume */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1.5 text-sovereign-stone hover:text-sovereign-espresso transition-colors"
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={isMuted ? 0 : volume}
                      onChange={e => { setVolume(Number(e.target.value)); setIsMuted(false) }}
                      className="w-20 h-1 accent-sovereign-brown"
                      aria-label="Volume"
                    />
                  </div>
                </div>
              </div>

              {/* AI Features */}
              <div className="px-8 py-4 border-t border-sovereign-faintstone flex items-center gap-4">
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sovereign-bone text-[12px] font-medium text-sovereign-espresso hover:bg-sovereign-parchment transition-colors">
                  <Mic size={14} className="text-sovereign-brown" />
                  AI Transcribe
                </button>
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sovereign-bone text-[12px] font-medium text-sovereign-espresso hover:bg-sovereign-parchment transition-colors">
                  <Download size={14} className="text-sovereign-brown" />
                  Offline Download
                </button>
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sovereign-bone text-[12px] font-medium text-sovereign-espresso hover:bg-sovereign-parchment transition-colors">
                  <ListMusic size={14} className="text-sovereign-brown" />
                  Save to Study Path
                </button>
              </div>
            </div>
          </div>

          {/* Track List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-sovereign-stone/20 shadow-sovereign overflow-hidden">
              <div className="px-5 py-4 border-b border-sovereign-faintstone">
                <div className="flex items-center gap-2">
                  <ListMusic size={14} className="text-sovereign-stone" />
                  <span className="section-header">Queue</span>
                </div>
              </div>
              <div className="max-h-[480px] overflow-y-auto">
                {sampleTracks.map((t, i) => (
                  <motion.button
                    key={t.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => { setCurrentTrack(i); setProgress(0); setIsPlaying(true) }}
                    className={`w-full text-left px-5 py-3 border-b border-sovereign-faintstone/50 flex items-center gap-3 transition-colors ${
                      currentTrack === i
                        ? 'bg-sovereign-bone border-l-2 border-l-sovereign-brown'
                        : 'hover:bg-sovereign-bone/50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-sovereign-parchment flex items-center justify-center flex-shrink-0">
                      {currentTrack === i && isPlaying ? (
                        <div className="flex items-end gap-0.5 h-3">
                          <span className="w-0.5 bg-sovereign-brown rounded-full animate-pulse" style={{ height: '60%' }} />
                          <span className="w-0.5 bg-sovereign-brown rounded-full animate-pulse" style={{ height: '100%', animationDelay: '0.15s' }} />
                          <span className="w-0.5 bg-sovereign-brown rounded-full animate-pulse" style={{ height: '40%', animationDelay: '0.3s' }} />
                        </div>
                      ) : (
                        <span className="text-[11px] font-mono text-sovereign-stone">{i + 1}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`text-[13px] truncate ${currentTrack === i ? 'text-sovereign-brown font-medium' : 'text-sovereign-espresso'}`}>
                        {t.title}
                      </p>
                      <p className="text-[11px] text-sovereign-stone truncate">{t.source}</p>
                    </div>
                    <span className="text-[11px] text-sovereign-stone font-mono flex-shrink-0">{t.duration}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
