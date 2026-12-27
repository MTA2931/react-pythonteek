<<<<<<< HEAD
import UserProfile from "./components/UserProfile"

function App() {
  return(
    <div>
      <UserProfile name="mani" age={15} job="web developer" />
      <UserProfile name="roya" age={39} job="body biulder" />
    </div>
=======

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'

function App() {
  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
>>>>>>> 326e53a9ebad9995e60feab78ec265aad2f0f76b
  )
}

export default App