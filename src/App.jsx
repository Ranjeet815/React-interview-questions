import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CounterApp from './Components/Day1/CounterApp'
import HideShow from './Components/Day1/HideShow'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
       <h1>Day one</h1>
       <CounterApp/>
       <HideShow/>
      </section>

   
    </>
  )
}

export default App
