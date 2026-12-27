import UserProfile from "./components/UserProfile"

function App() {
  let count = 0

  function Increase() {
    count = count + 1
    console.log(count)
  }

  return(
    <div>
      <UserProfile name="mani" age={15} job="web developer" />
      <UserProfile name="roya" age={39} job="body biulder" />
      <h2> --- </h2>
      <h3>count: {count}</h3>
      <button onClick={Increase}>add</button>
    </div>
  )
}

export default App