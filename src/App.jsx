// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import { Section } from 'lucide-react'
import './App.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Sections from './components/Sections'
// import HeroVideo from './components/Herovideo'

function App() {


  return (
   <>
   {/* <HeroVideo /> */}
     {/* <h2 className='text-4xl font-ptsans'>Recipe</h2> */}
     <Header />
     {/* <HeroSection /> */}
     <Sections />
   </>
  )
}

export default App
