import React from 'react'
import Navbar from './components/Navbar/Navbar'
import About from './components/About/About'
import Skill from './components/Skill/Skill'
import Experience from './components/Experience/Experience'
import Work from './components/Work/Work'
import Education from './components/Education/Education'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div className='bg-[#050414]'>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]">

      </div>
      <div className='relative pt-18'>
        <Navbar/>
        <About/>
        <Skill/>
        <Experience/>
        <Work/>
        <Education/>
        <Footer/>
        <Contact/>
        <h1>B</h1>
      </div>
    </div>
  )
}

export default App
