import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

export default function EnterButton({ label, onClick }) {
  const reduceMotion = useReducedMotion()

  return (
    <span className="relative inline-flex">
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-rose"
          animate={{ scale: [1, 1.12], opacity: [0.8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative inline-flex min-h-14 cursor-pointer items-center gap-2 rounded-full bg-rose px-8 text-lg font-extrabold text-[#3D2B25] shadow-soft"
      >
        <Heart aria-hidden="true" size={20} fill="currentColor" />
        {label}
        <Sparkles aria-hidden="true" size={20} />
      </motion.button>
    </span>
  )
}
