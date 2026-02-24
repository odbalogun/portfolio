import { useState } from 'react'
import './App.css'

// Header with name and title
function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1 className="name">Oduntan Balogun</h1>
        <p className="title">Fullstack Developer</p>
        <div className="contact-info">
          <a href="mailto:hello@oduntan.dev">hello@oduntan.dev</a>
          <span>•</span>
          <span>Nigeria</span>
          <span>•</span>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">github.com/oduntan</a>
          <a href="https://linkedin.com/in/oduntan" target="_blank" rel="noopener noreferrer">linkedin.com/in/oduntan</a>
        </div>
      </div>
    </header>
  )
}

// Summary section
function Summary() {
  return (
    <section className="section summary">
      <div className="container">
        <h2 className="section-title">Summary</h2>
        <p>
          Fullstack developer with 5+ years of experience building web applications 
          using Python (Django, Flask, FastAPI) and React. Passionate about creating 
          efficient, scalable solutions and clean user experiences. Strong focus on 
          code quality, testing, and continuous learning.
        </p>
      </div>
    </section>
  )
}

// Experience section
function Experience() {
  const experiences = [
    {
      role: 'Senior Fullstack Developer',
      company: 'Tech Company',
      period: '2022 - Present',
      description: [
        'Lead development of microservices architecture using Python and Node.js',
        'Built and maintained customer-facing web applications with React',
        'Mentored junior developers and conducted code reviews',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ]
    },
    {
      role: 'Fullstack Developer',
      company: 'Startup Inc.',
      period: '2020 - 2022',
      description: [
        'Developed e-commerce platform serving 10k+ monthly users',
        'Built RESTful APIs and real-time features with WebSockets',
        'Optimized database queries improving response times by 40%',
        'Collaborated with design team to improve user experience'
      ]
    },
    {
      role: 'Junior Developer',
      company: 'Web Agency',
      period: '2019 - 2020',
      description: [
        'Built responsive websites using React and Django',
        'Participated in agile development processes',
        'Maintained and updated existing client projects'
      ]
    }
  ]

  return (
    <section className="section experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-list">
          {experiences.map((exp, i) => (
            <div key={i} className="experience-item">
              <div className="exp-header">
                <div>
                  <h3 className="role">{exp.role}</h3>
                  <p className="company">{exp.company}</p>
                </div>
                <span className="period mono">{exp.period}</span>
              </div>
              <ul className="description">
                {exp.description.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects section
function Projects() {
  const projects = [
    {
      name: 'E-commerce Platform',
      description: 'Full-featured online store with payment integration, inventory management, and admin dashboard.',
      tech: ['Django', 'React', 'PostgreSQL', 'Stripe'],
      link: 'https://github.com'
    },
    {
      name: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates and team features.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      link: 'https://github.com'
    },
    {
      name: 'API Gateway Service',
      description: 'Scalable API management system with rate limiting, authentication, and analytics.',
      tech: ['Python', 'FastAPI', 'Redis', 'Docker'],
      link: 'https://github.com'
    }
  ]

  return (
    <section className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="project-list">
          {projects.map((project, i) => (
            <div key={i} className="project-item">
              <h3 className="project-name">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.name}
                </a>
              </h3>
              <p>{project.description}</p>
              <div className="tech-stack mono">
                {project.tech.join(' • ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Skills section
function Skills() {
  const skillCategories = [
    {
      name: 'Languages',
      skills: 'Python, JavaScript, TypeScript, SQL'
    },
    {
      name: 'Frontend',
      skills: 'React, HTML, CSS, Tailwind'
    },
    {
      name: 'Backend',
      skills: 'Django, Flask, FastAPI, Node.js, Express'
    },
    {
      name: 'Databases',
      skills: 'PostgreSQL, MongoDB, SQLite, Redis'
    },
    {
      name: 'Tools & DevOps',
      skills: 'Git, Docker, AWS, Linux, Nginx'
    }
  ]

  return (
    <section className="section skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div key={i} className="skill-category">
              <h3>{cat.name}</h3>
              <p>{cat.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Education section
function Education() {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University Name',
      year: '2015 - 2019'
    }
  ]

  return (
    <section className="section education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        {education.map((edu, i) => (
          <div key={i} className="education-item">
            <div className="edu-header">
              <h3 className="degree">{edu.degree}</h3>
              <span className="year mono">{edu.year}</span>
            </div>
            <p className="school">{edu.school}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Contact section
function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section contact">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        {submitted ? (
          <div className="success-message">
            <p>Thanks for your message. I'll get back to you soon.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        )}
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="mono">© {new Date().getFullYear()} Oduntan Balogun</p>
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Summary />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
