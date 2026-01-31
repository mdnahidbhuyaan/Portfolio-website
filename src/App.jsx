import React from 'react'
import Navbar from "./components/Navbar/Navbar"
import About from "./components/About/About"
import Contact from "./components/Contact/Contact"
import Education from "./components/Education/Education"
import Footer from "./components/Footer/Footer"
import Skill from "./components/Skill/Skill"
import Work from "./components/Work/Work"
import Experience from "./components/Experience/Experience"


const App = () => {
  return (
    <div className='bg-[#050414]'>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]">

      </div>
      <div className='relative pt-15'>
        <Navbar/>
        <About/>
        <Skill/>
        <Experience/>
        <Work/>
        <Education/>
        <Footer/>
        <Contact/>
      </div>
    </div>
  )
}

export default App
