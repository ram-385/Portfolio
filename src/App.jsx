import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home.jsx'
import NavBar from './components/navbar/NavBar.jsx'
import Footer from './components/Footer/Footer.jsx'
import About from './pages/about/About.jsx'
import Education from './pages/education/Education.jsx'
import Skill from './pages/skills/Skill.jsx'
import Projects from './pages/projects/projects.jsx'
import Contact from './pages/contact/Contact.jsx'
import './App.css'
function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Education' element={<Education />} />
        <Route path='/Skills' element={<Skill />} />
        <Route path='/Projects' element={<Projects />} />
         <Route path='/Contact' element={<Contact/>}/>
      </Routes>
      <Footer />
    </>
  )
}

export default App
