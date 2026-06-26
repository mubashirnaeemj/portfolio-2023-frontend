import Image from 'next/image'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Skills from './components/Skills'
import Project from './components/Project'

export default function Home() {
  return (
    <div>
      <Hero />
      <Skills />
      <Project />
      <Contact />
      <p>
      </p>
    </div>
  )
  }
