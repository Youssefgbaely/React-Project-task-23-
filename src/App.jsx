// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import { Blog } from './Pages/Home/Blog'
import { Discount } from './Pages/Home/Discount'
import { Home } from './Pages/Home/Home'
import { Social } from './Pages/Home/social'

export function App() {

  return (
    <>
      <Home />
      <Blog/>
      <Social />
      <Discount />
    </>

  )
}


