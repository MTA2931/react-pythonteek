
import '../App.css'

function Home() {
  const skills = [
    'Python',
    'JavaScript',
    'React',
    'HTML5',
    'CSS3',
    'Flask',
    'Git & GitHub',
    'SQL',
    'Responsive Design',
  ]

  const projects = [
    {
      name: 'ShopPilot',
      category: 'Web Application',
      description:
        'A management platform designed to help online shops manage products, orders, inventory, and customers.',
      tech: 'Python · Flask · SQLite · JavaScript',
      link: 'https://github.com/MTA2931/shop-pilot',
    },
    {
      name: 'ShopPilot Bot',
      category: 'Telegram Bot',
      description:
        'A Telegram Bot for customers and ShopPilot panel',
      tech: 'Python · Flask · API · Telegram Bot',
      link: 'https://github.com/MTA2931/shop-pilot-bot',
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="hero section" id="home">
        <div className="hero-content">
          <p className="eyebrow">HEY THERE! I'M</p>

          <h1>
            A Web Developer
            <br />
            & <span>Python Programmer.</span>
          </h1>

          <p className="hero-description">
            I build modern web applications, develop useful
            digital solutions, and turn ideas into reality
            through code.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
            </a>

            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>

          <div className="hero-status">
            <span className="status-dot"></span>
            Available for new opportunities
          </div>
        </div>

        <div className="hero-card">
          <div className="terminal-header">
            <span></span>
            <span></span>
            <span></span>
            <p>developer.js</p>
          </div>

          <div className="terminal-code">
            <p>
              <span className="code-purple">const</span> developer = {'{'}
            </p>

            <p>
              &nbsp;&nbsp;name: <span className="code-green">'MTA'</span>,
            </p>

            <p>
              &nbsp;&nbsp;role: <span className="code-green">'Developer'</span>,
            </p>

            <p>
              &nbsp;&nbsp;languages: [
              <span className="code-green">'Python'</span>,
            </p>

            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span className="code-green">'JavaScript'</span>
              ],
            </p>

            <p>
              &nbsp;&nbsp;passion: <span className="code-green">'Coding'</span>
            </p>

            <p>{'}'}</p>

            <p className="terminal-comment">
              // Always learning, always building.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about" id="about">
        <div className="section-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">
          <div>
            <h3>Building things with code.</h3>

            <p>
              I'm a developer passionate about programming,
              web technologies, and creating practical
              solutions to real-world problems.
            </p>

            <p>
              My main interests are Python development,
              backend engineering, and modern frontend
              technologies. I enjoy learning new tools,
              experimenting with ideas, and improving
              my development skills through real projects.
            </p>
          </div>

          <div className="about-highlight">
            <h3>My Philosophy</h3>
            <p>
              Learn continuously. Build consistently.
              Improve every day.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <span className="skill-indicator"></span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">SOME OF MY WORK</p>
          <h2>Featured <span>Projects</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-top">
                <span className="project-category">
                  {project.category}
                </span>

                <span className="project-icon">&lt;/&gt;</span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <p className="project-tech">{project.tech}</p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact" id="contact">
        <div className="section-heading">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Have a Project in <span>Mind?</span></h2>
        </div>

        <p>
          I'm always interested in learning, collaborating,
          and working on exciting ideas.
        </p>

        <a
          href="https://github.com/MTA2931"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Visit My GitHub ↗
        </a>
      </section>
    </main>
  )
}

export default Home
