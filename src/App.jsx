import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'
import {
  perfil,
  categoriasHabilidades,
  sobre,
  projetos,
} from './data/dados.js'

export default function App() {
  return (
    <>
      <Header nome={perfil.nome} />
      <main>
        <Hero perfil={perfil} />
        <Skills categorias={categoriasHabilidades} />
        <About sobre={sobre} />
        <Projects projetos={projetos} />
      </main>
      <Footer contatos={perfil.contatos} nome={perfil.nome} />
    </>
  )
}
