import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectSelection from './components/projects/ProjectSelection'
import SkillsSection from "./components/skills/SkillsSection";
import Footer from './components/Footer'
const App = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Projects/>
      <ProjectSelection/>
      <SkillsSection/>
      <Footer/>
    </>
  )
}

export default App
