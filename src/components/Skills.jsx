import { useState } from 'react'
import SectionTitle from './SectionTitle.jsx'
import SkillCard from './SkillCard.jsx'

export default function Skills({ categorias }) {
  // Guarda o id da aba selecionada
  const [abaAtiva, setAbaAtiva] = useState(categorias[0].id)

  const categoriaAtual = categorias.find((c) => c.id === abaAtiva)

  return (
    <section id="habilidades" className="section">
      <div className="container">
        <SectionTitle numero="01" titulo="Habilidades" />

        <div className="abas" role="tablist">
          {categorias.map((categoria) => (
            <button
              key={categoria.id}
              role="tab"
              aria-selected={categoria.id === abaAtiva}
              className={categoria.id === abaAtiva ? 'aba aba--ativa' : 'aba'}
              onClick={() => setAbaAtiva(categoria.id)}
            >
              {categoria.titulo}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {categoriaAtual.habilidades.map((habilidade) => (
            <SkillCard
              key={habilidade.nome}
              nome={habilidade.nome}
              detalhe={habilidade.detalhe}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
