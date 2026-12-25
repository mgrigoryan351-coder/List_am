import { useState, useEffect } from 'react'
import Home from './pages/Home.jsx'
import Favorites from './pages/Favorites.jsx'
import HelpPage from './pages/HelpPage.jsx'
import Delivery from './pages/Delivery.jsx'
import ListAdsRules from './pages/ListAdsRules.jsx'

function App() {
  const [page, setPage] = useState(window.location.hash)

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('list-favorites')
    if (saved) {
      return JSON.parse(saved)
    }
    return []
  })

  useEffect(() => {
    localStorage.setItem('list-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    function changePage() {
      setPage(window.location.hash)
      window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', changePage)

    return () => window.removeEventListener('hashchange', changePage)
  }, [])

  function toggleFavorite(item) {
    const exists = favorites.find((f) => f.t === item.t)

    if (exists) {
      setFavorites(favorites.filter((f) => f.t !== item.t))
    } else {
      setFavorites([...favorites, item])
    }
  }

  if (page === '#/favorites') {
    return <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
  }

  if (page === '#/help') {
    return <HelpPage />
  }

  if (page.startsWith('#/delivery-guide')) {
    return <Delivery />
  }

  if (page === '#/list-ads-rules') {
    return <ListAdsRules />
  }

  return <Home favorites={favorites} toggleFavorite={toggleFavorite} />
}

export default App