import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Practice from './components/Practice'
import Approach from './components/Approach'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Practice />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
