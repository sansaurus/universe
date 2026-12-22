import { useEffect, useRef } from 'react'
import { ArrowLeft, BookHeart, Gift, Images, Mail, Sparkles } from 'lucide-react'
import { content } from '../../data/content.js'

// A preview of the chapters. They become links as each phase is built.
const CHAPTERS = [
  { Icon: Images, title: 'Our Little Memories' },
  { Icon: BookHeart, title: 'Our Story' },
  { Icon: Sparkles, title: 'Reasons I Love You' },
  { Icon: Mail, title: 'Letters For You' },
  { Icon: Gift, title: 'Birthday Surprise' },
]

export default function UniverseHome({ onHome }) {
  const headingRef = useRef(null)

  // Tells keyboard and screen-reader users that the page changed.
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), [])

  return (
    <div className="mx-auto min-h-svh max-w-xl px-6 py-6">
      <button
        type="button"
        onClick={onHome}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-sm font-extrabold shadow-soft"
      >
        <ArrowLeft aria-hidden="true" size={18} />
        Home
      </button>

      <h1 ref={headingRef} tabIndex={-1} className="mt-10 text-center font-hand text-4xl leading-tight font-bold break-words outline-none">
        {content.universe.heading} <span className="block text-5xl">{content.herName}</span>
      </h1>
      <p className="mx-auto mt-4 max-w-sm text-center leading-relaxed">{content.universe.message}</p>

      <ul className="mt-10 space-y-4">
        {CHAPTERS.map(({ Icon, title }) => (
          <li key={title} className="flex items-center gap-4 rounded-2xl bg-white/80 p-4 shadow-soft">
            <span className="rounded-full bg-blush p-3">
              <Icon aria-hidden="true" size={22} />
            </span>
            <span className="flex-1 font-hand text-2xl font-bold">{title}</span>
            <span className="text-xs font-bold text-cocoa">Soon</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
