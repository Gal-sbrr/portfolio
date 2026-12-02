// Título padrão das seções, reaproveitado em todas elas.
export default function SectionTitle({ numero, titulo }) {
  return (
    <div className="section-title">
      <span className="section-title__numero">{numero}</span>
      <h2>{titulo}</h2>
    </div>
  )
}
