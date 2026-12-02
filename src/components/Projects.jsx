import SectionTitle from './SectionTitle.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects({ projetos }) {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <SectionTitle numero="03" titulo="Projetos" />

        <div className="projects-grid">
          {projetos.map((projeto) => (
            <ProjectCard key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </div>
    </section>
  )
}
