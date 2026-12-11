
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)

  const roles = [
    'Associate Analyst',
    'Data Enthusiast',
    'Technology Explorer',
    'Problem Solver'
  ]

  // Rotate professional introduction
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((previous) => (previous + 1) % roles.length)
    }, 2500)

    return () => clearInterval(timer)
  }, [])

  // Reveal sections while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((element) => {
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const skills = [
    {
      name: 'SQL',
      detail: 'Working with queries, joins and data validation.',
      icon: '⌘'
    },
    {
      name: 'Python',
      detail: 'Exploring Python programming and data analysis.',
      icon: '🐍'
    },
    {
      name: 'Pandas',
      detail: 'DataFrames, transformations and data quality checks.',
      icon: '▦'
    },
    {
      name: 'SAS',
      detail: 'Working with data steps and PROC SQL.',
      icon: '◈'
    },
    {
      name: 'DB2',
      detail: 'Database queries and backend data processing.',
      icon: '▤'
    },
    {
      name: 'Power BI',
      detail: 'Creating reports and data visualizations.',
      icon: '▥'
    }
  ]

  return (
    <div className={darkMode ? 'portfolio dark' : 'portfolio'}>

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Subiksha<span>.</span>
        </a>

        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['Home', 'About', 'Experience', 'Skills', 'Learning', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle light and dark theme"
            title="Switch theme"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="pulse-dot"></span>
            WELCOME TO MY PROFESSIONAL SPACE
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Subiksha <span>Devi.</span>
          </h1>

          <h2 className="role-heading">
            I'm a <span key={roleIndex}>{roles[roleIndex]}</span>
          </h2>

          <p className="hero-description">
            Exploring the world of data and technology,
            solving problems, and turning ideas into
            meaningful practical solutions.
          </p>

         
<div className="hero-buttons">
  <a href="#projects" className="primary-btn">
    Explore My Work ↗
  </a>

  <a
    href="/Resume/Subiksha_Devi_J_Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="secondary-btn"
  >
    View My Resume ↗
  </a>

  <a href="#contact" className="secondary-btn">
    Let's Connect
  </a>
</div>


          <div className="hero-social">
            <a href="#experience">Professional Journey</a>
            <span>·</span>
            <a href="#skills">Technical Skills</a>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="decoration-circle circle-one"></div>
          <div className="decoration-circle circle-two"></div>
          <div className="floating-card">
            <span>✦</span>
            <div>
              <strong>Always Learning</strong>
              <small>Always Building</small>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section reveal" id="about">
        <div className="section-heading">
          <span className="section-label">A LITTLE INTRODUCTION</span>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Curious by nature. Driven by learning.</h3>
            <p>
              I'm an Associate Analyst at Wipro with experience
              in data processing, backend operations, SQL,
              SAS, DB2 and data validation.
            </p>
            <p>
              Beyond my professional work, I enjoy exploring
              Python, data analytics and emerging technologies
              through hands-on personal projects.
            </p>
          </div>

          <div className="about-highlight">
            <span className="highlight-icon">✧</span>
            <h3>My approach</h3>
            <p>
              Learn with curiosity, build with purpose,
              and improve with every experience.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section reveal" id="experience">
        <div className="section-heading">
          <span className="section-label">WHERE I'VE WORKED</span>
          <h2>Professional Experience</h2>
        </div>

        <div className="experience-card">
          <div className="experience-marker"></div>
          <div>
            <span className="card-label">PROFESSIONAL EXPERIENCE</span>
            <h3>Associate Analyst</h3>
            <h4>Wipro</h4>
            <p>
              Contributing to backend data processing,
              SQL-based data handling, SAS updates,
              validation activities and project deliverables.
            </p>

            <div className="tag-list">
              <span>SQL</span>
              <span>SAS</span>
              <span>DB2</span>
              <span>JCL</span>
              <span>Data Validation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section reveal" id="skills">
        <div className="section-heading">
          <span className="section-label">MY TOOLKIT</span>
          <h2>Skills & Technologies</h2>
          <p>Technologies I've worked with and explored.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <span className="skill-icon">{skill.icon}</span>
              <h3>{skill.name}</h3>
              <p>{skill.detail}</p>
            </div>
          ))}
        </div>
      </section>

      
      {/* Learning & Development */}
      <section className="section reveal" id="learning">
        <div className="section-heading">
          <span className="section-label">GROWTH & DEVELOPMENT</span>
          <h2>Learning & Upgrading Myself</h2>
          <p>
            Applying what I learn through practical work
            while continuously exploring new technologies.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <span className="skill-icon">📊</span>
            <h3>Data Analytics</h3>
            <p>
              Applying Python, Pandas, SQL and Power BI
              through hands-on projects, data transformations
              and practical analysis.
            </p>
            <span className="project-status">
              Hands-on Practice
            </span>
          </div>

          <div className="skill-card">
            <span className="skill-icon">⚙️</span>
            <h3>Data Engineering</h3>
            <p>
              Exploring ETL processes, data pipelines,
              data warehousing and modern data technologies
              to understand the data engineering lifecycle.
            </p>
            <span className="project-status">
              Exploring
            </span>
          </div>
        </div>

        {/* My Learning Hub */}
        <div className="section-heading learning-hub-heading">
          <span className="section-label">SHARING WHAT I LEARN</span>
          <h2>My Learning Hub</h2>
          <p>
            Notes, concepts and practical examples from
            my continuous learning journey.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <span className="skill-icon">🐍</span>
            <h3>Python Programming Notes</h3>
            <p>
              My structured Python notes covering fundamental
              programming concepts, explanations and examples.
            </p>
            <span className="project-status">
              Notes Prepared
            </span>
          </div>

          <div className="skill-card">
            <span className="skill-icon">🐼</span>
            <h3>Pandas Notes</h3>
            <p>
              Learning DataFrames, Series, filtering,
              indexing and data transformations with
              practical examples.
            </p>
            <span className="project-status">
              In Progress
            </span>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section reveal" id="projects">
        <div className="section-heading">
          <span className="section-label">MY WORK</span>
          <h2>Projects & Practical Work</h2>
          <p>
            Turning data into meaningful insights through
            hands-on projects and problem-solving.
          </p>
        </div>

        <div className="project-grid">

          {/* Project 1 */}
          <div className="project-card">
            <div className="project-number">
              01 / DATA ANALYTICS
            </div>

            <div className="project-symbol">▥</div>

            <h3>DataChangeQualityMonitor</h3>

            <p>
              A data quality monitoring solution that compares
              datasets, identifies added, deleted and modified
              records, and detects data quality issues.
            </p>

            <div className="tag-list">
              <span>Python</span>
              <span>Pandas</span>
              <span>SQLite</span>
              <span>Power BI</span>
            </div>

            <span className="project-status">
              ✓ Completed
            </span>

            <a
              href="https://github.com/subikshadevij/DataChangeQualityMonitor"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View GitHub Repository ↗
            </a>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-number">
              02 / DATA ANALYTICS
            </div>

            <div className="project-symbol">⌁</div>

            <h3>Food Delivery Analytics</h3>

            <p>
              An ongoing analytical project exploring food
              delivery data through data cleaning, merging,
              transformations and business analysis using Python
              and Pandas.
            </p>

            <div className="tag-list">
              <span>Python</span>
              <span>Pandas</span>
              <span>Data Cleaning</span>
              <span>Data Analysis</span>
            </div>

            <span className="project-status">
              Currently In Progress
            </span>
          </div>

        </div>
      </section>

      
{/* Contact */}
<section className="section contact-section reveal" id="contact">
  <span className="section-label">LET'S CONNECT</span>
  <h2>Have an idea or opportunity?</h2>
  <p>
    I'm always interested in connecting with people
    who share an interest in data and technology.
  </p>

  <div className="hero-buttons">
    <a
      href="https://www.linkedin.com/in/subiksha-devi-j/"
      target="_blank"
      rel="noreferrer"
      className="primary-btn"
    >
      LinkedIn ↗
    </a>

    <a
      href="https://github.com/subikshadevij"
      target="_blank"
      rel="noreferrer"
      className="secondary-btn"
    >
      GitHub ↗
    </a>
  </div>
</section>


      {/* Footer */}
      <footer>
        <a href="#home" className="footer-logo">
          Subiksha<span>.</span>
        </a>

        <p>Associate Analyst | Data Analytics & Technology</p>

        <span>© 2026 Subiksha Devi. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default App
