export default function HelpGroup({ title, links }) {
  return (
    <div className="hgroup">
      <h3>{title}</h3>
      {links.map((text) => (
        <a key={text}>{text}</a>
      ))}
    </div>
  )
}
