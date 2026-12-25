import { useState } from 'react'
import Scenery from './Scenery.jsx'

// ete nkary chka public/images-um, cuyc enq talis SVG nkar
function Img({ file, theme, alt }) {
  const [error, setError] = useState(false)

  if (!file || error) {
    return <Scenery theme={theme} label={alt} />
  }

  let src = '/images/' + file
  if (file.startsWith('http')) {
    src = file
  }

  return <img src={src} alt={alt} referrerPolicy="no-referrer" onError={() => setError(true)} />
}

export default Img
