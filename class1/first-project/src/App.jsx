import "./App.css"

function App () {
  const name = "Mani"
  const age = 14
  const job = "Web Developer"

  return (
    <div className="profile">
      <h1>Hey there. I'm {name}</h1>
      <h2>Welcome to my Portfilo</h2>
      <p>I'm {age} years old</p>
      <p>My job is {job}</p>
    </div>
  )
};

export default App