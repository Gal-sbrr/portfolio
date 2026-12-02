import Avatar from './Avatar.jsx'

export default function Hero({ perfil }) {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__texto">
          <p className="etiqueta">{perfil.disponibilidade}</p>
          <h1>
            Olá, eu sou <span className="destaque">{perfil.nome}</span>.
          </h1>
          <p className="hero__cargo">{perfil.cargo}</p>
          <p className="hero__descricao">{perfil.descricao}</p>

          <div className="hero__acoes">
            <a className="botao botao--primario" href="#projetos">
              Ver projetos
            </a>
            <a className="botao" href={perfil.contatos.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <p className="hero__local">{perfil.localizacao}</p>
        </div>

        <div className="hero__foto">
          <Avatar src={perfil.foto} nome={perfil.nome} />
        </div>
      </div>
    </section>
  )
}
