import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // let count = 5

  let [count, setCount] = useState(5)

  const addValue = () => {
    //count = count + 1
    if (count < 20)
    setCount(count + 1)
    //console.log("clicked",count)
  }

  const removeValue = () => {
    //count = count - 1
    if (count > 0)
    setCount(count - 1)
    //console.log("clicked",count)
  }
  return (
    <>
      <h1>Counter App</h1>
      <h2>Counter Value: {count}</h2>

      <button onClick={addValue}>Increase  Value</button>
      <br/>
      <br/>
      <button onClick={removeValue}>Decrease Value</button>
    </>
  )
}

export default App
