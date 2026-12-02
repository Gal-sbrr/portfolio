import { useState } from 'react'

const links = [
  { href: '#habilidades', texto: 'Habilidades' },
  { href: '#sobre', texto: 'Sobre mim' },
  { href: '#projetos', texto: 'Projetos' },
]

export default function Header({ nome }) {
  // Controla se o menu está aberto (usado no layout de celular)
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="header__logo">
          {nome}
          <span className="header__ponto">.</span>
        </a>

        <button
          className="header__toggle"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-expanded={menuAberto}
          aria-label="Abrir ou fechar o menu"
        >
          {menuAberto ? 'Fechar' : 'Menu'}
        </button>

        <nav className={menuAberto ? 'nav nav--aberto' : 'nav'}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuAberto(false)}
            >
              {link.texto}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
