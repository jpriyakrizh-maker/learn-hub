import { useState } from 'react'

export default function Img({ src, alt = '', className = 'photo' }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return null
  return (
    <img className={className} src={src} alt={alt} loading="lazy"
         decoding="async" referrerPolicy="no-referrer"
         onError={() => setFailed(true)} />
  )
}