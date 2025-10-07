import { useState } from 'react'
import './App.css'
import Quizz from './components/quizz'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Quizz/>
    </>
  )
}

export default App
