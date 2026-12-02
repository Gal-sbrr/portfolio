import { useState } from 'react'

export default function ProjectCard({ projeto }) {
  // Controla se os detalhes do projeto estão visíveis
  const [aberto, setAberto] = useState(false)

  return (
    <article className={aberto ? 'project-card project-card--aberto' : 'project-card'}>
      <h3>{projeto.titulo}</h3>
      <p className="project-card__resumo">{projeto.resumo}</p>

      <ul className="tags">
        {projeto.tecnologias.map((tec) => (
          <li key={tec} className="tag tag--mono">
            {tec}
          </li>
        ))}
      </ul>

      {aberto && <p className="project-card__detalhes">{projeto.detalhes}</p>}

      <div className="project-card__acoes">
        <button className="link-botao" onClick={() => setAberto(!aberto)}>
          {aberto ? 'Ocultar detalhes' : 'Ver detalhes'}
        </button>
        {projeto.link && (
          <a className="link-botao" href={projeto.link} target="_blank" rel="noreferrer">
            Código no GitHub
          </a>
        )}
      </div>
    </article>
  )
}
