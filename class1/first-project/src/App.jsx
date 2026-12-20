import "./App.css"
import Welcome from "./Welcome"

function App () {
  const name = "Mani"
  const age = 14
  const job = "Web Developer"

  return (
    <div>
      <div className="profile">
        <h1>Hey there. I'm {name}</h1>
        <p>I'm {age} years old</p>
        <p>My job is {job}</p>
      </div>
      <div className="profile">
        <Welcome/>
      </div>
    </div>
  )
};

export default App