import { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext(null)
export function FavoritesProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('list-favorites') || '[]') } catch { return [] }
  })
  useEffect(() => { localStorage.setItem('list-favorites', JSON.stringify(items)) }, [items])
  const has = (item) => items.some(x => x.t === item.t)
  const toggle = (item) => setItems(old => old.some(x => x.t === item.t)
    ? old.filter(x => x.t !== item.t) : [...old, item])
  return <FavoritesContext.Provider value={{ items, has, toggle }}>{children}</FavoritesContext.Provider>
}
export const useFavorites = () => useContext(FavoritesContext)

export function FavoriteHeart({ item }) {
  const { has, toggle } = useFavorites()
  const active = has(item)
  return <button type="button" className={'heart fav-heart' + (active ? ' selected' : '')}
    aria-label={active ? 'Հեռացնել ընտրյալներից' : 'Ավելացնել ընտրյալներում'}
    aria-pressed={active} onClick={e => { e.preventDefault(); e.stopPropagation(); toggle(item) }}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill={active ? '#ff4266' : 'white'} stroke={active ? '#ff4266' : '#555'} strokeWidth="1.6">
      <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c2 0 3.3 1.1 4.1 2.3L12 10l1.7-2.2c.8-1.2 2.1-2.3 4.1-2.3 3.2 0 5.1 3.1 3.7 6.3C19.5 16.4 12 21 12 21z"/>
    </svg>
  </button>
}
