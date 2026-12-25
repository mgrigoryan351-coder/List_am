import { useEffect, useRef, useState } from 'react'
import './identify.css'

// the three benefits on the left side of the modal
const perks = [
  ['users', 'Վստահության մակարդակի աճ'],
  ['rocket', 'Հուսալիության և հեղինակության ցուցանիշ'],
  ['key', 'Պաշտպանություն խարդախություններից'],
]

const icons = {
  users: <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm7 0a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6zM9 13c-3 0-6 1.5-6 4v2h12v-2c0-2.5-3-4-6-4zm7 .5c-.6 0-1.2.1-1.8.2 1.2 1 1.8 2.2 1.8 3.6V19h5v-1.8c0-2-2.3-3.7-5-3.7z" />,
  rocket: <path d="M14 3c3.5 0 6 .5 7 1-.5 1-1 3.5-1 7l-4.5 4.5-4-4L14 3zM9 12.5l2.5 2.5-3 .5-1.5 3-1.5-1.5-1.5-1.5 3-1.5.5-3zm6-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />,
  key: <path d="M7 8a4 4 0 1 0 3.9 5H17v-2h-1v-1h-2v1h-3.1A4 4 0 0 0 7 8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />,
}

function ImId() {
  return (
    <span className="imid-logo">
      im<b>I</b><i><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0b3b30" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg></i>
    </span>
  )
}

export default function Identify({ onClose }) {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | sent
  const inputRef = useRef(null)

  // focus the input, close on Escape, lock page scroll while open
  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleChange = (e) => {
    // only digits, max 8 (Armenian numbers are +374 and 8 digits)
    setPhone(e.target.value.replace(/\D/g, '').slice(0, 8))
    setError('')
  }

  const submit = (e) => {
    e.preventDefault()
    if (phone.length === 0) return setError('Լրացրեք հեռախոսահամարը')
    if (phone.length < 8) return setError('Հեռախոսահամարը պետք է լինի 8 նիշ')
    setStatus('loading')
    // fake request, there is no backend in this clone
    setTimeout(() => setStatus('sent'), 1200)
  }

  const formatted = phone.replace(/(\d{2})(\d{2})(\d{0,2})(\d{0,2})/, (_, a, b, c, d) => [a, b, c, d].filter(Boolean).join(' '))

  return (
    <div className="idov" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="idmodal" role="dialog" aria-modal="true" aria-label="Ինքնության նույնականացում">
        <button className="idclose" onClick={onClose} aria-label="Փակել">
          <svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 5l14 14M19 5L5 19" stroke="#111" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>

        <aside className="idleft">
          <h2>Ինքնության նույնականացում</h2>
          <p>Պաշտպանեք Ձեզ և օգնեք List-ը դարձնել ավելի անվտանգ բոլորի համար՝ նույնականանալով imID-ի միջոցով: Որպես նույնականացված անձ, Դուք կվայելեք.</p>
          <ul>
            {perks.map(([ic, text]) => (
              <li key={text}>
                <span className="perkic"><svg viewBox="0 0 24 24" width="20" height="20" fill="#0b3b30">{icons[ic]}</svg></span>
                {text}
              </li>
            ))}
          </ul>
          <hr />
          <h4>Անձի նույնականացումը անցնելու համար Դուք պետք է ունենաք imID</h4>
          <a className="idabout" href="#">imID-ի մասին</a>
        </aside>

        <section className="idright">
          <div className="idlogos">
            <ImId />
            <span className="vbar" />
            <span className="logo small"><span className="mark" />list</span>
          </div>

          {status === 'sent' ? (
            <div className="idsent">
              <div className="ok"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <h3>Հայտն ուղարկվեց</h3>
              <p>Բացեք imID հավելվածը +374 {formatted} համարով և հաստատեք նույնականացումը:</p>
              <button className="idbtn" onClick={onClose}>Փակել</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label className={'idfield' + (error ? ' bad' : '')}>
                <span className="cc">+374</span>
                <input ref={inputRef} type="tel" inputMode="numeric" value={formatted} onChange={handleChange} placeholder="Հեռախոս *" />
              </label>
              {error && <div className="iderr">{error}</div>}
              <button className="idbtn" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Սպասեք...' : <>Նույնականանալ <ImId /> -ով</>}
              </button>
              <p className="idterms">Շարունակելով՝ Դուք տալիս եք Ձեր համաձայնությունը «ԼԻՍՏ ԳՐՈՒՊ» ՓԲԸ-ին մշակել, ներառյալ փոխանցել ձեր հեռախոսահամարը «ԻՄ ԱՅԴԻ» ՓԲԸ-ին օրենսդրությամբ սահմանված կարգով:</p>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}
