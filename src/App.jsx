



import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import Navbar from './Components/Navbar'
import { BrowserRouter,  Routes, Route } from "react-router-dom";
import About from './Pages/About'
import Skills from './Pages/Skills'
import Project from './Pages/Project'
import Contact from './Pages/Contact'
import ContactSection from './Pages/Contact'







function App(){




   
  

  return (

    
    <BrowserRouter>
      <Navbar />

      <Routes>
         <Route path="/" element={<About />} />
       <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>

    

  );
  

<ContactSection/>
};
  


export default App
