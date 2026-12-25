import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import HelpGroup from '../components/HelpGroup.jsx'
import { helpColumns } from '../data/helpData.js'
import Icon from '../components/Icon.jsx'
import '../css/help.css'

export default function HelpPage() {
  return (
    <div className="hp">
      <Header />

      <main className="wrap">
        <div className="crumbs">
          <a href="#/">Գլխավոր</a>
          <span>›</span>
          <span>Տեղեկանք</span>
        </div>

        <div className="hcols">
          {helpColumns.map((groups, i) => (
            <div key={i}>
              {groups.map((g) => <HelpGroup key={g.title} {...g} />)}
            </div>
          ))}
        </div>
      </main>

      <button className="chat" aria-label="Չատ"><Icon name="chat" size={30} /><sup>6</sup></button>

      <Footer />
    </div>
  )
}
