import { useState } from 'react'
import Identify from './Identify.jsx'
import Icon from './Icon.jsx'
import CategoryMenu from './CategoryMenu.jsx'

export default function Header() {
  const [showId, setShowId] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <div className="topbar"><div className="wrap">
        <span className="pill">Ստեղծել Ձեր խանութը</span><a onClick={() => setShowId(true)}>Նույնականացում</a><a href="#/delivery-guide/buy">List Առաքում</a>
        <a>List Գովազդ <em className="new">նոր</em></a>
        <span className="sp" /><a href="#/help">Տեղեկանք</a><a>Հետադարձ կապ</a><span className="flag" />
      </div></div>

      <header className={menuOpen ? 'head open' : 'head'}><div className="wrap row">
        <a className="logo" href="#/" onClick={() => setMenuOpen(false)}><span className="mark" />list</a>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'} <span>Բաժիններ</span></button>
        <div className="search"><Icon name="search" /><input placeholder="Որոնում" /><Icon name="camera" /></div>
        <span className="ic"><Icon name="bell" size={28} /></span><span className="ic"><Icon name="chat" size={28} /><sup>6</sup></span><span className="ic"><Icon name="basket" size={28} /></span><a className="ic" href="#/favorites" aria-label="Ընտրյալներ" title="Ընտրյալներ"><Icon name="heart" size={28} /></a>
        <span className="avatar">Ո</span>
        <button className="cta">Տեղադրել հայտարարություն</button>
      </div>
        {menuOpen && <CategoryMenu />}
      </header>

      {showId && <Identify onClose={() => setShowId(false)} />}
    </>
  )
}
