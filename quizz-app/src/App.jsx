import { useState } from 'react'
import './App.css'
import Quizz from './components/quizz/Quizz'
import Login from './components/login/Login'
import UserMode from './components/mode/UserMode'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <UserMode/>
    {/* <Login/> */}
      <Quizz/>
    </>
  )
}

export default App
