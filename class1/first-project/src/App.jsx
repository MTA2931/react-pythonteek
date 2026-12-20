function App () {
  const name = "Mani"
  const age = 14

  return (
    <div>
      <h1 className="title">Hello {name}</h1>
      <p>I'm {age} years old</p>
      <p>Next years, I'm {age + 1} years old</p>
    </div>
  )
};

export default App