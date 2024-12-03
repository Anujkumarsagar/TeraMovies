import { motion } from 'framer-motion'

export function LoadingSpinner() {
  return (
    <motion.div
      className="flex items-center justify-center h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-center space-x-2">
        <div className="w-4 h-4 rounded-full bg-[#E50914] animate-pulse" />
        <div className="w-4 h-4 rounded-full bg-[#E50914] animate-pulse" />
        <div className="w-4 h-4 rounded-full bg-[#E50914] animate-pulse" />
      </div>
    </motion.div>
  )
}