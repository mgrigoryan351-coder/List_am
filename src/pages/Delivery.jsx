import { useState } from 'react'
import '../css/delivery.css'

const steps = [
  ['Գտեք ապրանքը', 'Եթե հայտարարության մեջ տեսնում եք «Գնել հիմա» կամ «Ավելացնել զամբյուղ» կոճակը, ապրանքը կարող եք պատվիրել առաքմամբ:'],
  ['Ձևակերպեք պատվերը', 'Ընտրեք առաքման հասցեն և հարմար ժամը, ապա վճարեք ապահով՝ List-ում:'],
  ['Հետևեք պատվերին', 'Պատվերի կարգավիճակը տեսանելի է «Իմ պատվերները» բաժնում:'],
  ['Ստուգեք դռան մոտ', 'Բացեք ծանրոցը, մինչ առաքիչը սպասում է, և ընդունեք կամ հրաժարվեք:'],
]
const compare = [
  ['🚚', 'Ապրանքի ստացում', 'Պայմանավորվում եք հանդիպման ժամի ու վայրի մասին և գնում ապրանքը վերցնելու', 'Առաքիչը պատվերը հասցնում է ձեր նշած հասցեով'],
  ['💳', 'Վճարում', 'Կանխիկ՝ հանդիպման ժամանակ', 'Վճարում եք ապահով՝ List-ում'],
  ['🔍', 'Ստուգում', 'Որոշել տեղում՝ առանց եռադարձի', 'Ստուգել դռան մոտ, ընդունել կամ մերժել'],
  ['📄', 'Պատմություն', 'Զանգեր և հաղորդագրություններ', 'Պատվերի ընթացքն ու պատմությունը՝ «Իմ պատվերներում»'],
  ['↩️', 'Եթե ինչ-որ բան այն չէ', 'Վերադարձի հարցը լուծում եք վաճառողի հետ', 'Վերադարձի հստակ պայմաններ և List-ի աջակցություն'],
]
const faq = [
  'Ո՞ր ապրանքները կարելի է պատվիրել առաքումով',
  'Ի՞նչ արժե առաքումը',
  'Ե՞րբ կհասնի',
  'Կարելի՞ է վճարել կանխիկ',
  'Իսկ եթե ապրանքն այն չէ, ինչ պատվիրել եմ',
  'Որտե՞ղ տեսնեմ իմ պատվերները',
]
const faqAns = 'Մանրամասները կարող եք տեսնել List հավելվածում կամ դիմել աջակցության ծառայությանը:'

function Floating() {
  return (
    <div className="float">
      <div className="fc f1"><div className="fimg">🧸</div><b>8 500 ֏</b><p>Փափուկ արջուկ, 40 սմ</p><span className="buy">Գնել հիմա</span></div>
      <div className="fc f2"><div className="fimg dark">🛢️</div><b>12 000 ֏</b><p>Յուղ 10W-40, 4 լ</p><span className="buy">Գնել հիմա</span></div>
      <div className="fc f3"><div className="fimg">📱</div><b>749 000 ֏</b><p>iPhone 18 Pro Max, 256 ԳԲ, նոր</p><span className="buy">Գնել հիմա</span></div>
    </div>
  )
}

export default function Delivery() {
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState(-1)
  return (
    <div className="dv">
      <header className="dvhead"><a href="#/" className="logo"><span className="mark" />list</a><span className="flag" /></header>

      <section className="dvhero">
        <div>
          <h1>Պատվիրած՝ List-ից:<br /><span>Առաքված՝ մինչև ձեր դուռը:</span></h1>
          <p>Վճարեք ապահով, ընտրեք առաքման հարմար ժամային միջակայքը և ստուգեք ապրանքն առաքման պահին՝ նախքան այն ընդունելը:</p>
          <a className="pbtn" href="#/">Տեսնել առաքումով ապրանքները</a>
        </div>
        <Floating />
      </section>

      <section className="dvdark">
        <h2>Նախ ստուգեք, հետո ընդունեք</h2>
        <p className="lead">Բացեք ծանրոցը, մինչ առաքիչը սպասում է: Ընդունեք պատվերը կամ վերադարձրեք այն առաքիչին: Ձեր գումարը մնում է List-ում, մինչև ընդունեք պատվերը:</p>
        <div className="three">
          {[['🔒', 'Առաքման պահին կանխիկ պետք չէ', 'Վճարեք ապահով՝ պատվերը ձևակերպելիս: Առաքիչին վճարելու կարիք չկա:'],
            ['📦', 'Որոշում եք դռան մոտ', 'Բացեք ծանրոցը, քանի դեռ առաքիչը սպասում է: Ընդունեք կամ հրաժարվեք:'],
            ['💰', 'Գումարը կվերադարձնենք', 'Հրաժարվել եք պատվերից: Կվերադարձնենք վճարված գումարը: Պատվերը կմնա «Իմ պատվերներ» բաժնում:']].map(([i, t, d]) => (
            <div key={t}><div className="pedestal">{i}</div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <a className="plink" href="#/delivery-guide/buy">Կարդալ վերադարձի քաղաքականությունը →</a>
      </section>

      <section className="how">
        <div className="howl">
          <h2>Ինչպես<br />գնել առաքումով</h2>
          {steps.map(([t, d], i) => (
            <div key={t} className={'step' + (i === step ? ' on' : '')} onClick={() => setStep(i)}>
              <h3><i>{i + 1}</i> {t}</h3>{i === step && <p>{d}</p>}
            </div>
          ))}
        </div>
        <div className="shoecard"><div className="shoe">👟</div><b>24 900 ֏</b><p>Սպորտային կոշիկներ, 41 չափս, նոր</p>
          <div className="brow"><span className="buy wide">Գնել հիմա</span><span className="bag2">🧺</span></div></div>
      </section>

      <section className="why">
        <h2>Ինչո՞ւ ընտրել List Առաքումը</h2>
        <div className="table">
          <div className="th"><span /><b>Առանց List Առաքման</b><b className="pu">List Առաքումով</b></div>
          {compare.map(([ic, t, a, b]) => (
            <div className="tr" key={t}><span className="lab"><em>{ic}</em><b>{t}</b></span>
              <span className="no"><i>×</i>{a}</span><span className="yes"><i>✓</i>{b}</span></div>
          ))}
        </div>
        <div className="center"><a className="pbtn" href="#/">Տեսնել առաքումով ապրանքները</a></div>
      </section>

      <section className="faqwrap">
        <div className="cart">
          <h2>Հավանեցի՞ք: Ավելացրեք զամբյուղ</h2>
          <p>Պահեք ապրանքները զամբյուղում և ընտրեք, թե ինչ պատվիրել: Ապրանքները խմբավորված են վաճառողներով, ամեն վաճառողի համար՝ առանձին ձևակերպում:</p>
          <div className="box">🎧</div>
        </div>
        <div>
          <h2>Հարցեր գնման մասին</h2>
          {faq.map((q, i) => (
            <div key={q} className={'qa' + (open === i ? ' open' : '')}>
              <button onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><i>{open === i ? '−' : '+'}</i></button>
              {open === i && <p>{faqAns}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="seller">
        <div><h2>Ձեր հաջորդ գնորդն արդեն այստեղ է</h2><p>Բացեք խանութ: Վաճառեք առաքումով Երևանի տարածքում:</p></div>
        <div className="pods">👕👟🎧</div>
        <a className="white" href="#/">Դառնալ վաճառող ›</a>
      </section>

      <section className="appbar">
        <span className="appicon" />
        <div><h2>Հավելվածում ավելի հարմար է</h2><p>Գնեք առաքումով, հետևեք պատվերներին և ստացեք առաքիչի հաղորդագրությունները՝ ամենը List հավելվածում:</p></div>
        <span className="sp" /><b className="st">App Store</b><b className="st">Google Play</b><span className="qr2" />
      </section>

      <footer className="dvfoot"><span>© 2005-2026 List.am</span><span className="sp" /><a>Տեղեկանք</a><a>Հետադարձ կապ</a><a>Օգտագործման համաձայնագիր</a></footer>
    </div>
  )
}
