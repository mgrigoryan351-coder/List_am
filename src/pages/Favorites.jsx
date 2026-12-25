import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Card from '../components/Card.jsx'
import JobCard from '../components/JobCard.jsx'

function Favorites({ favorites, toggleFavorite }) {
  return (
    <>
      <Header />

      <main className="wrap favorites-page">
        <h1>Ընտրյալներ</h1>

        {favorites.length === 0 ? (
          <div className="empty-fav">
            <h2>Դեռ ընտրյալներ չկան</h2>
            <p>Սեղմեք հայտարարության սրտիկի վրա՝ այն այստեղ ավելացնելու համար։</p>
            <a href="#/">Վերադառնալ գլխավոր էջ</a>
          </div>
        ) : (
          <div className="grid c5">
            {favorites.map((item) =>
              item.logo ? (
                <JobCard key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
              ) : (
                <Card key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
              )
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  )
}

export default Favorites
