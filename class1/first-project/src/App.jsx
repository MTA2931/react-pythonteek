import UserProfile from "./components/UserProfile"
import { useState } from "react"

function App() {
  const [count , setCount] = useState(0)

  function increase() {
    setCount(count + 1)
    console.log(count)
  }

  return(
    <div>
      <UserProfile name="mani" age={15} job="web developer" />
      <UserProfile name="roya" age={39} job="body biulder" />
      
      <h2> --- </h2>
      
      <h3>count: {count}</h3>
      <button onClick={increase}>add</button>
    </div>
  )
}

export default App