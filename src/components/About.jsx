import SectionTitle from './SectionTitle.jsx'

export default function About({ sobre }) {
  return (
    <section id="sobre" className="section section--alt">
      <div className="container">
        <SectionTitle numero="02" titulo="Sobre mim" />

        <div className="about">
          <div className="about__texto">
            {sobre.paragrafos.map((paragrafo, i) => (
              <p key={i}>{paragrafo}</p>
            ))}

            <h3 className="about__subtitulo">Interesses</h3>
            <ul className="tags">
              {sobre.interesses.map((interesse) => (
                <li key={interesse} className="tag">
                  {interesse}
                </li>
              ))}
            </ul>
          </div>

          <ol className="timeline">
            {sobre.objetivos.map((objetivo) => (
              <li key={objetivo.titulo} className="timeline__item">
                <span className="timeline__quando">{objetivo.titulo}</span>
                <p>{objetivo.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
