import { useState } from 'react'
import Scenery from './Scenery.jsx'
// Tries /images/<file> first (put your real photos in public/images). Falls back to a scenery SVG.
export default function Img({ file, theme, alt }) {
  const [failed, setFailed] = useState(!file)
  if (failed) return <Scenery theme={theme} label={alt} />
  return <img src={file.startsWith('http') ? file : `/images/${file}`} referrerPolicy="no-referrer" alt={alt || ''} loading="lazy" onError={() => setFailed(true)} />
}
