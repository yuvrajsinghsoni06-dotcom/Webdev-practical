import { useState } from 'react'
import Question1 from './question1'
import Question2 from "./question2"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Question1/>
      <Question2/>
    </>
  )
}

export default App
