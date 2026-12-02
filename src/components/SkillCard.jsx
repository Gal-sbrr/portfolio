export default function SkillCard({ nome, detalhe }) {
  return (
    <div className="skill-card">
      <h3>{nome}</h3>
      <p>{detalhe}</p>
    </div>
  )
}
