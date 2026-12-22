import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkle, Star } from 'lucide-react'

// Positions hug the edges so the shapes never sit on top of the text.
const SHAPES = [
  { Icon: Heart, top: '7%', left: '8%', size: 22, delay: 0 },
  { Icon: Star, top: '12%', left: '84%', size: 18, delay: 1.2 },
  { Icon: Sparkle, top: '28%', left: '90%', size: 14, delay: 0.6 },
  { Icon: Star, top: '40%', left: '5%', size: 14, delay: 2 },
  { Icon: Heart, top: '58%', left: '88%', size: 20, delay: 1.6 },
  { Icon: Sparkle, top: '70%', left: '9%', size: 20, delay: 0.3 },
  { Icon: Heart, top: '88%', left: '16%', size: 14, delay: 2.4 },
  { Icon: Star, top: '90%', left: '80%', size: 22, delay: 0.9 },
]

export default function FloatingDecor() {
  const reduceMotion = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {SHAPES.map(({ Icon, top, left, size, delay }) => (
        <motion.span
          key={`${top}-${left}`}
          className="absolute text-rose"
          style={{ top, left }}
          animate={reduceMotion ? { opacity: 0.7 } : { y: [0, -12, 0], opacity: [0.45, 0.85, 0.45] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon size={size} fill="currentColor" strokeWidth={1} />
        </motion.span>
      ))}
    </div>
  )
}
