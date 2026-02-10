import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from "./components/Home.jsx"
import About from "./components/About.jsx"


function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/about' element={<About />}/>
    </Routes>
   </div>
  )
}

export default App
