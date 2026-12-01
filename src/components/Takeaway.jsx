function Takeaway({ label = 'Key takeaway', children }) {
  return (
    <aside className="takeaway">
      <span className="takeaway-label">{label}</span>
      <p>{children}</p>
    </aside>
  )
}

export default Takeaway
