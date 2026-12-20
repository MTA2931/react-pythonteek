function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        MTA<span>.</span>
      </a>

      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact" className="nav-contact">
          Contact Me
        </a>
      </nav>
    </header>
  )
}

export default Header