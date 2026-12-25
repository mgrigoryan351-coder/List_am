// Armenian-style landscape illustrations (SVG). Used when no real photo exists in /public/images
const themes = {
  ararat:  { sky: ['#f6b26b', '#6b5b95'], far: '#8d7fb3', near: '#3d3a5c', snow: true },
  dilijan: { sky: ['#cfe8d5', '#8fbf9a'], far: '#4f8a5b', near: '#2c5e3a', trees: true },
  yerevan: { sky: ['#ffd9b0', '#e98a6b'], far: '#c06a58', near: '#7a3e3a', city: true },
  sevan:   { sky: ['#bfe3f5', '#5aa3d0'], far: '#6f8fa8', near: '#2f6e9c', lake: true },
  autumn:  { sky: ['#fde7b0', '#e9a24b'], far: '#b9722f', near: '#7a4a1c', trees: true },
  winter:  { sky: ['#e6eef7', '#b7c8dc'], far: '#9db0c7', near: '#e9f0f8', snow: true },
}
export default function Scenery({ theme = 'ararat', label }) {
  const t = themes[theme] || themes.ararat
  const id = 'g' + theme
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label || theme}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.sky[0]} /><stop offset="1" stopColor={t.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx="320" cy="70" r="26" fill="#fff" opacity=".55" />
      <path d="M0 210 L90 120 L140 170 L230 70 L330 190 L400 140 V300 H0Z" fill={t.far} />
      {t.snow && <path d="M230 70 L205 105 L222 98 L235 112 L250 96 L262 104Z" fill="#fff" />}
      <path d="M0 250 Q100 190 200 230 T400 215 V300 H0Z" fill={t.near} />
      {t.lake && <ellipse cx="200" cy="262" rx="190" ry="26" fill="#9fd0ee" opacity=".8" />}
      {t.trees && [40, 90, 150, 270, 330, 375].map((x, i) => (
        <g key={x}><polygon points={`${x},${200 - i % 2 * 12} ${x - 22},${250} ${x + 22},${250}`} fill="#1f4a2c" />
        <polygon points={`${x},${178 - i % 2 * 12} ${x - 17},${222} ${x + 17},${222}`} fill="#2e6b40" /></g>
      ))}
      {t.city && [60, 110, 160, 215, 270, 320].map((x, i) => (
        <rect key={x} x={x} y={205 - (i % 3) * 14} width="34" height={60 + (i % 3) * 14} fill="#5a2f33" />
      ))}
    </svg>
  )
}
