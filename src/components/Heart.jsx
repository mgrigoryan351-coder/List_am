function Heart({ item, favorites, toggleFavorite }) {
  const isFavorite = favorites.some((f) => f.t === item.t)

  return (
    <button
      type="button"
      className={isFavorite ? 'heart fav-heart selected' : 'heart fav-heart'}
      aria-label={isFavorite ? 'Հեռացնել ընտրյալներից' : 'Ավելացնել ընտրյալներում'}
      onClick={() => toggleFavorite(item)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill={isFavorite ? '#ff4266' : 'white'} stroke={isFavorite ? '#ff4266' : '#555'} strokeWidth="1.6">
        <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c2 0 3.3 1.1 4.1 2.3L12 10l1.7-2.2c.8-1.2 2.1-2.3 4.1-2.3 3.2 0 5.1 3.1 3.7 6.3C19.5 16.4 12 21 12 21z" />
      </svg>
    </button>
  )
}

export default Heart
