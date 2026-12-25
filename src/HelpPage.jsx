import Header from './Header.jsx'
import Footer from './Footer.jsx'
import HelpGroup from './HelpGroup.jsx'
import { helpColumns } from './helpData.js'
import Icon from './Icon.jsx'
import './help.css'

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
