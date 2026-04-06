import { useState } from 'react'
import './App.css'
import Greeting from './components/Greeting'

function App() {
  const [count, setCount] = useState(0)

  return (
    
      <div>
        <Greeting />
      </div>

        
  )
}


export default App
