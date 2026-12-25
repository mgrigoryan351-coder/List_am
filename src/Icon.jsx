const paths = {
  car: 'M3 17v-5l2-6h14l2 6v5H3zM3 12h18M6 17v2M18 17v2M7 14.5h1M16 14.5h1',
  monitor: 'M3 4h18v12H3zM8 20h8M12 16v4M9 10a4 4 0 0 1 6 0M11 12a2 2 0 0 1 2 0',
  washer: 'M5 3h14v18H5zM5 8h14M8 5.5h1M12 11a4 4 0 1 0 .1 0',
  house: 'M3 11l9-8 9 8M5 10v11h14V10M12 21v-7M12 16c-3 0-3-3-3-3s3 0 3 3',
  shirt: 'M8 3L3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-1 3-7 3-8 0z',
  bottle: 'M9 3h6v3H9zM10 6v3M14 6v3M7 9h10v12H7zM10 13h4v4h-4z',
  stroller: 'M4 4h3l2 9h9a7 7 0 0 0-7-7v7M9 13l-1 3h10M9 20a1.5 1.5 0 1 0 .1 0M17 20a1.5 1.5 0 1 0 .1 0',
  ball: 'M12 3a9 9 0 1 0 .1 0M3 12h18M12 3v18M6 6c4 3 4 9 0 12M18 6c-4 3-4 9 0 12',
  pet: 'M7 5c-3 0-4 3-3 7l3-1M17 5c3 0 4 3 3 7l-3-1M7 5h10v10a5 5 0 0 1-10 0zM10 11h.1M14 11h.1M11 15h2',
  food: 'M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 3c-4 3-4 10 0 10v8z',
  tool: 'M3 11l9-8 9 8v10H3zM14 9a3 3 0 0 0-3 4l-2 4 2 1 2-4a3 3 0 0 0 3-4l-2 2-2-1z',
  business: 'M3 4h18v12H3zM8 20h8M12 16v4M12 8a2 2 0 1 0 .1 0M12 6v2M12 12v2M8 10h2M14 10h2',
  other: 'M4 4h16v16H4zM8 12h.1M12 12h.1M16 12h.1',
  infinity: 'M12 12c-2-4-8-4-8 0s6 4 8 0 8-4 8 0-6 4-8 0z',
  bell: 'M6 17v-7a6 6 0 0 1 12 0v7l2 1H4zM10 21h4',
  chat: 'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',
  basket: 'M3 9h18l-2 11H5zM8 9l2-5h4l2 5',
  heart: 'M12 20s-8-5-9-10c-.5-3 1.5-5 4.500-5 2 0 3.5 1 4.500 3 1-2 2.500-3 4.500-3 3 0 5 2 4.500 5-1 5-9 10-9 10z',
  search: 'M11 4a7 7 0 1 0 .1 0M16 16l5 5',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM12 10a3.5 3.5 0 1 0 .1 0',
}

export default function Icon({ name, size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
