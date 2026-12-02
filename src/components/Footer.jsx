export default function Footer({ contatos, nome }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {new Date().getFullYear()} {nome}. Feito com React e Vite.
        </p>
        <div className="footer__links">
          <a href={contatos.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${contatos.email}`}>{contatos.email}</a>
        </div>
      </div>
    </footer>
  )
}
