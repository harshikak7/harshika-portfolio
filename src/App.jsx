import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectSelection from './components/projects/ProjectSelection'
import ClientWork from './components/client/ClientWork'
import SkillsSection from "./components/skills/SkillsSection";
import Footer from './components/Footer'
import Cursor from './components/Cursor'
const App = () => {
  return (
    <>
    <Cursor/>
      <Navbar/>
      <Hero/>
      <Projects/>
      <ProjectSelection/>
      <ClientWork/>
      <SkillsSection/>
      <Footer/>
    </>
  )
}

export default App
