import { motion } from 'framer-motion'
import Polaroid from '../ui/Polaroid.jsx'
import EnterButton from './EnterButton.jsx'
import { content } from '../../data/content.js'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } } }
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function WelcomePage({ onEnter }) {
  const { herName, welcome } = content

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto flex min-h-svh max-w-xl flex-col items-center justify-center px-8 py-10 text-center"
    >
      <motion.p variants={item} className="text-xs font-extrabold tracking-[0.3em] uppercase">
        {welcome.eyebrow}
      </motion.p>

      {welcome.photo && (
        <motion.div variants={item} className="mt-8 w-52 sm:w-60">
          <Polaroid
            src={welcome.photo}
            alt={welcome.photoAlt}
            caption={welcome.photoCaption}
            loading="eager"
            className="-rotate-2"
          />
        </motion.div>
      )}

      <motion.h1 variants={item} className="mt-8 w-full font-hand leading-none break-words">
        <span className="block text-4xl text-brown sm:text-5xl">{welcome.greeting}</span>
        <span className="mt-2 block text-[clamp(3.25rem,16vw,6rem)] font-bold">{herName}</span>
      </motion.h1>

      <motion.p variants={item} className="mt-4 max-w-sm text-base leading-relaxed sm:text-lg">
        {welcome.message}
      </motion.p>

      <motion.div variants={item} className="mt-8">
        <EnterButton label={welcome.buttonLabel} onClick={onEnter} />
      </motion.div>

      <motion.p variants={item} className="mt-6 font-hand text-xl">
        {welcome.footnote}
      </motion.p>
    </motion.div>
  )
}
