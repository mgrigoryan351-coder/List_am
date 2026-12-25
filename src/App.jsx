import Img from './Img.jsx'
import Delivery from './Delivery.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import HelpPage from './HelpPage.jsx'
import { useEffect, useState } from 'react'
import { categories, deals, cars, commercial, pets, flats, jobs, businesses, promos } from './data.js'

import { FavoritesProvider, FavoriteHeart, useFavorites } from './Favorites.jsx'

function Card({ x }) {
  return (
    <div className="card">
      <div className="thumb"><Img file={x.file} theme={x.theme} alt={x.t} />
        <FavoriteHeart item={x} />
        {x.badge && <span className="badge">{x.badge}</span>}
      </div>
      <b className="price">{x.p}</b>
      <p className={'title' + (x.link ? ' blue' : '')}>{x.t}</p>
      {x.m && <small>{x.m}</small>}
      <small>{x.c}</small>
    </div>
  )
}

const Section = ({ title, blue, children, cols = 5 }) => (
  <section className="sec">
    <h2 className={blue ? 'blue' : ''}>{title} <i>›</i></h2>
    <div className={'grid c' + cols}>{children}</div>
  </section>
)

function Home() {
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
            <div key={d.t} className="card dk"><div className="thumb"><Img file={d.file} theme={d.theme} alt={d.t} /><FavoriteHeart item={d} /></div>
              <b className="price">{d.p}</b><p className="title">{d.t}</p></div>
          ))}</div>
        </section>

        <Section title="Վազքով մեքենաներ">{cars.map(c => <Card key={c.t} x={c} />)}</Section>
        <Section title="Առևտրային տարածքների վաճառք" blue cols={4}>{commercial.map(c => <Card key={c.t} x={c} />)}</Section>
        <Section title="Կենդանիներ և ապրանքներ" cols={4}>{pets.map(c => <Card key={c.t} x={c} />)}</Section>
        <Section title="Բնակարանների վաճառք">{flats.map(c => <Card key={c.t} x={c} />)}</Section>

        <Section title="Աշխատանք" cols={4}>{jobs.map(j => (
          <div key={j.t} className="card"><div className="thumb job"><div className="jl">{j.logo}</div><FavoriteHeart item={j} /></div>
            <p className="title">{j.t}</p><small>{j.m}</small><small>{j.c}</small></div>
        ))}</Section>
      </main>

      <Footer />
    </>
  )
}

function FavoritesPage() {
  const { items } = useFavorites()
  return <>
    <Header />
    <main className="wrap favorites-page">
      <h1>Ընտրյալներ</h1>
      {items.length ? <div className="grid c5">{items.map(x => x.logo
        ? <div className="card" key={x.t}><div className="thumb job"><div className="jl">{x.logo}</div><FavoriteHeart item={x} /></div><p className="title">{x.t}</p><small>{x.m}</small><small>{x.c}</small></div>
        : <Card key={x.t} x={x} />)}</div>
        : <div className="empty-fav"><h2>Դեռ ընտրյալներ չկան</h2><p>Սեղմեք հայտարարության սրտիկի վրա՝ այն այստեղ ավելացնելու համար։</p><a href="#/">Վերադառնալ գլխավոր էջ</a></div>}
    </main><Footer />
  </>
}

export default function App() {
  return <FavoritesProvider><Router /></FavoritesProvider>
}

function Router() {
  const [path, setPath] = useState(location.hash.slice(1) || '/')
  useEffect(() => {
    const on = () => { setPath(location.hash.slice(1) || '/'); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  if (path === '/favorites') return <FavoritesPage />
  if (path === '/help') return <HelpPage />
  return path.startsWith('/delivery-guide') ? <Delivery /> : <Home />
}
