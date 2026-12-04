import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from '../components/Navbar.jsx'
import Home from '../pages/home.jsx'
import Footer from '../components/Footer.jsx'
function App() {
  return (
    <div className="bg-black min-h-screen text-white p-10">
      <div className="flex justify-between items-center mb-10">

      <Navbar />
      <Home /> 
      <Footer />
      
    </div>
    </div>
  )
}

export default App
