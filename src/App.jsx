import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Batsman from "./batsman"
import Bowler from "./bowler"
import Users from "./users"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Users></Users>
  <Batsman></Batsman>
  <Bowler></Bowler>
    </>
  )
}

export default App
