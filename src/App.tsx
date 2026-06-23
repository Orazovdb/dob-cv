import { Background } from './components/Background/Background'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Skills } from './components/Skills/Skills'
import { Backend } from './components/Backend/Backend'
import { Contact } from './components/Contact/Contact'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <>
      <Background />
      <Header />
      <main className="main">
        <Hero />
        <Skills />
        <Backend />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
