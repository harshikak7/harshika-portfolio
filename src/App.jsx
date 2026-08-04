import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectSelection from './components/projects/ProjectSelection'
const App = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Projects/>
      <ProjectSelection/>
    </>
  )
}

export default App
