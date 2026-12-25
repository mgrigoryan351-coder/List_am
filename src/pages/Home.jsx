import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Img from '../components/Img.jsx'
import Heart from '../components/Heart.jsx'
import Card from '../components/Card.jsx'
import JobCard from '../components/JobCard.jsx'
import { categories, deals, cars, commercial, pets, flats, jobs, businesses, promos } from '../data/data.js'

function Home({ favorites, toggleFavorite }) {
  return (
    <>
      <Header />

      <main className="wrap">
        <div className="cats">{categories.map(c => (
          <a key={c.t} className="cat"><span>{c.t}</span><div className="catimg"><Img file={c.file} theme={c.theme} alt={c.t} /></div></a>
        ))}</div>

        <div className="hero">
          <div className="biz">
            <h3>Բիզնես էջեր ›</h3>
            <div className="logos">{businesses.map(b => <div key={b} className="logo-box">{b}</div>)}</div>
          </div>
          <div className="app">
            <small>Գտեք ձեզ անհրաժեշտ ամեն ինչ</small>
            <h3>Ներբեռնեք<br /><span>հավելվածը</span></h3>
            <div className="stores"><b>Google Play</b><b>App Store</b></div>
            <div className="qr" />
          </div>
        </div>

        <div className="promos">{promos.map((p, i) => <div key={p} className={'promo p' + i}>{p}</div>)}</div>

        <section className="dark">
          <div className="darkhead"><div><h2><a href="#/delivery-guide/buy">Գնել առաքումով</a></h2><p>List-ի վաճառողներից՝ առաքմամբ մինչև ձեր դուռ:</p></div><a className="allbtn" href="#/delivery-guide/buy">Տեսնել բոլորը ›</a></div>
          <div className="grid c5">{deals.map(d => (
            <div key={d.t} className="card dk"><div className="thumb"><Img file={d.file} theme={d.theme} alt={d.t} /><Heart item={d} favorites={favorites} toggleFavorite={toggleFavorite} /></div>
              <b className="price">{d.p}</b><p className="title">{d.t}</p></div>
          ))}</div>
        </section>

        <section className="sec">
          <h2>Վազքով մեքենաներ <i>›</i></h2>
          <div className="grid c5">
            {cars.map((item) => (
              <Card key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
        </section>

        <section className="sec">
          <h2 className="blue">Առևտրային տարածքների վաճառք <i>›</i></h2>
          <div className="grid c4">
            {commercial.map((item) => (
              <Card key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
        </section>

        <section className="sec">
          <h2>Կենդանիներ և ապրանքներ <i>›</i></h2>
          <div className="grid c4">
            {pets.map((item) => (
              <Card key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
        </section>

        <section className="sec">
          <h2>Բնակարանների վաճառք <i>›</i></h2>
          <div className="grid c5">
            {flats.map((item) => (
              <Card key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
        </section>

        <section className="sec">
          <h2>Աշխատանք <i>›</i></h2>
          <div className="grid c4">
            {jobs.map((item) => (
              <JobCard key={item.t} item={item} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home
