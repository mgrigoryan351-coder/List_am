import Img from './Img.jsx'
import Heart from './Heart.jsx'

function Card({ item, favorites, toggleFavorite }) {
  return (
    <div className="card">
      <div className="thumb">
        <Img file={item.file} theme={item.theme} alt={item.t} />
        <Heart item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
        {item.badge && <span className="badge">{item.badge}</span>}
      </div>
      <b className="price">{item.p}</b>
      <p className={item.link ? 'title blue' : 'title'}>{item.t}</p>
      {item.m && <small>{item.m}</small>}
      <small>{item.c}</small>
    </div>
  )
}

export default Card
