import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Calculator2 } from './Component/Calculator2.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Calculator-2</h1>
    <Calculator2/>
    </div>
  )
}

export default App
