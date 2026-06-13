import { useEffect, useState } from 'react'

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'education', 'contact']
      const scrollPosition = window.scrollY + 140

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormStatus('sending')
    setTimeout(() => {
      setFormStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setFormStatus(''), 2200)
    }, 1000)
  }

  const skills = [
    { name: 'Core Java', level: 92, subtitle: 'Object-oriented programming, collections, multithreading' },
    { name: 'J2EE', level: 88, subtitle: 'Servlets, JSP, JDBC, session management' },
    { name: 'JavaScript', level: 90, subtitle: 'DOM, ES6+, client-side interactivity' },
    { name: 'React.js', level: 84, subtitle: 'Components, hooks, SPA architecture' },
    { name: 'Web Development', level: 90, subtitle: 'HTML, CSS, Tailwind CSS, responsive design' },
    { name: 'Databases', level: 82, subtitle: 'MySQL database design and query optimization' },
  ]

  const projects = [
    {
      title: 'Stock Market Prediction',
      description:
        'Machine learning model to predict short and long-term trends for NIFTY50 companies using financial and technical indicators.',
      features: ['Random Forest', 'XGBoost', 'LSTM', 'MSE/RMSE evaluation'],
      link: '#contact',
    },
    {
      title: 'Event Management System',
      description:
        'J2EE web application with user registration, login, event booking, and event administration modules.',
      features: ['HTML/CSS/JavaScript', 'Servlets/JSP', 'JDBC with MySQL', 'Session management'],
      link: '#contact',
    },
    {
        title: 'personal portfolio website',
        description:
          'A personal portfolio website built with React and Vite to showcase my skills, projects, and experience.',
        features: ['React.js', 'Vite', 'Responsive design', 'Smooth scrolling'],
        link: '#contact',
    }
  ]

  const education = [
    {
      title: 'B.Tech in Computer Science and Engineering',
      institution: 'Bheemanna Khandre Institute of Technology, VTU',
      period: '2022 - 2026',
      details: 'CGPA 8.66. Strong foundations in programming, data structures, and software development.',
    },
    {
      title: 'Java Full Stack with Generative AI',
      institution: 'Dhee Coding Lab',
      period: 'Ongoing',
      details: 'Practical training in Java Full Stack development with AI-enabled solution design.',
    },
  ]

  return (
    <div className="portfolio-page">
      <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-brand" onClick={() => scrollToSection('home')}>
            Sharifa
          </div>
          <div className="nav-links">
            {['home', 'about', 'projects', 'education', 'contact'].map((section) => (
              <button
                key={section}
                type="button"
                className={activeSection === section ? 'active' : ''}
                onClick={() => scrollToSection(section)}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Computer Science Engineer</span>
              <h1>Hi, I'm Sharifa.</h1>
              <p>
                Motivated CSE student with strong foundations in programming, data structures, and software development.
                I enjoy developing robust Java-based systems and predictive analytics models for practical business use.
              </p>
              <div className="hero-actions">
                <button type="button" className="primary-button" onClick={() => scrollToSection('projects')}>
                  View Projects
                </button>
                <button type="button" className="secondary-button" onClick={() => scrollToSection('contact')}>
                  Hire Me
                </button>
              </div>
              <div className="social-links">
                <a href="mailto:shaiksharifa417@gmail.com">📧</a>
                <a href="https://linkedin.com/in/shaik-sharifa" target="_blank" rel="noopener noreferrer">
                  💼
                </a>
              </div>
            </div>
            <div className="hero-panel">
              <div className="hero-card">
                <h2>Career Objective</h2>
                <p>
                  Motivated and detail-oriented CSE student seeking opportunities to apply technical and problem-solving
                  skills in a dynamic and innovative environment.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <h2 className="section-title">About Me</h2>
          <p className="section-text">
            I am passionate about building efficient, scalable solutions using Java, web technologies, and machine learning.
            My work blends full-stack development with data-driven modeling to solve real-world challenges.
          </p>
          <div className="card-grid">
            <div className="contact-card">
              <h3>Contact</h3>
              <p>9019314638</p>
              <p>shaiksharifa417@gmail.com</p>
              <p>https://linkedin.com/in/shaik-sharifa</p>
              <p>http://localhost:5173/</p>
            </div>
            <div className="contact-card">
              <h3>Location</h3>
              <p>India</p>
            </div>
            <div className="contact-card">
              <h3>Certification</h3>
              <p>CySeck Cybersecurity MOOC</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Skills</h2>
          <p className="section-text">
            Core skills include Java, J2EE, JavaScript, React.js, web development, and database management.
          </p>
          <div className="skill-grid">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-title">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: `${skill.level}%` }} />
                </div>
                <p className="skill-meta">{skill.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-title">Projects</h2>
          <p className="section-text">
            Highlighting my machine learning and full-stack Java work.
          </p>
          <div className="project-grid">
            {projects.map((project) => (
              <div key={project.title} className="project-card">
                <div className="project-card-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.features.map((feature) => (
                      <span key={feature}>{feature}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.link}>Get in touch</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <h2 className="section-title">Education</h2>
          <p className="section-text">
            Pursuing B.Tech in Computer Science and Engineering with practical Java Full Stack and Generative AI training.
          </p>
          <div className="card-grid">
            {education.map((item) => (
              <div key={item.title} className="contact-card">
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                <p>{item.period}</p>
                <p>{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <h2 className="section-title">Contact</h2>
          <p className="section-text">
            Let's connect and discuss how I can contribute to your next project.
          </p>
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Reach Out</h3>
              <div className="contact-info">
                <div className="contact-row">
                  <span>📧</span>
                  <span>shaiksharifa417@gmail.com</span>
                </div>
                <div className="contact-row">
                  <span>📱</span>
                  <span>9019314638</span>
                </div>
                <div className="contact-row">
                  <span>🌐</span>
                  <span>
                    <a href="https://linkedin.com/in/shaik-sharifa" target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/shaik-sharifa
                    </a>
                  </span>
                </div>
              </div>
            </div>
            
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Sharifa. Built with React and Vite.</p>
        <button type="button" onClick={() => scrollToSection('home')}>
          Back to top ↑
        </button>
      </footer>
    </div>
  )
}

export default Portfolio
