import UserProfile from "./components/UserProfile"

function App() {
  return(
    <div>
      <UserProfile name="mani" age={15} job="web developer" />
      <UserProfile name="roya" age={39} job="body biulder" />
    </div>
  )
}

export default App