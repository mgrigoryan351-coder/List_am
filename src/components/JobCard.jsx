import Heart from './Heart.jsx'

function JobCard({ item, favorites, toggleFavorite }) {
  return (
    <div className="card">
      <div className="thumb job">
        <div className="jl">{item.logo}</div>
        <Heart item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
      </div>
      <p className="title">{item.t}</p>
      <small>{item.m}</small>
      <small>{item.c}</small>
    </div>
  )
}

export default JobCard
