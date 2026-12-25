import { useState } from 'react'
import { menuItems, subMenus } from '../data/menuData.js'
import HelpGroup from './HelpGroup.jsx'
import Icon from './Icon.jsx'
import '../css/menu.css'

export default function CategoryMenu() {
  const [active, setActive] = useState('Գեղեցկություն և առողջություն')
  const columns = subMenus[active] || []

  return (
    <div className="catmenu">
      <div className="wrap cm-inner">
        <ul className="cm-list">
          {menuItems.map((item) => (
            <li
              key={item.title}
              className={item.title === active ? 'on' : ''}
              onMouseEnter={() => setActive(item.title)}
              onClick={() => setActive(item.title)}
            >
              <Icon name={item.icon} size={22} />
              <b>{item.title}</b>
              <i>›</i>
            </li>
          ))}
        </ul>

        {columns.map((groups, i) => (
          <div className="cm-col" key={i}>
            {groups.map((g) => <HelpGroup key={g.title} {...g} />)}
          </div>
        ))}
      </div>
    </div>
  )
}
