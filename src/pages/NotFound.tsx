import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full flex items-center justify-center bg-sovereign-white"
    >
      <div className="text-center px-6">
        <h1 className="font-serif text-[120px] text-sovereign-brown leading-none" style={{ fontSize: 'clamp(60px, 15vw, 120px)' }}>
          404
        </h1>
        <p className="text-[16px] text-sovereign-stone mt-4 mb-8 uppercase tracking-[0.12em] font-medium">
          Page Not Found
        </p>
        <p className="text-[13px] text-sovereign-stone/70 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved. Return to the Command Center to continue.
        </p>
        <button
          onClick={() => navigate('/')}
          className="luxury-button px-6 py-2.5"
        >
          Return to Command Center
        </button>
      </div>
    </motion.div>
  )
}
