import { useState } from 'react'
import { ImagePlus } from 'lucide-react'
import { assetUrl } from '../../lib/assetUrl.js'

/** A taped Polaroid frame. Shows a labelled placeholder if the photo is missing. */
export default function Polaroid({ src, alt, caption, className = '', loading = 'lazy' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const showPhoto = src && failedSrc !== src

  return (
    <figure className={`relative bg-white p-3 pb-2 shadow-soft ${className}`}>
      <span aria-hidden="true" className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3" />
      <div className="aspect-square overflow-hidden bg-blush/60">
        {showPhoto ? (
          <img
            src={assetUrl(src)}
            alt={alt}
            loading={loading}
            decoding="async"
            onError={() => setFailedSrc(src)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-rose p-3 text-center">
            <ImagePlus aria-hidden="true" className="text-brown" />
            <span className="text-sm font-bold">Your photo goes here</span>
            {src && <span className="text-xs break-all">public/{src}</span>}
          </div>
        )}
      </div>
      {caption && <figcaption className="pt-2 text-center font-hand text-2xl break-words">{caption}</figcaption>}
    </figure>
  )
}
