import { useState } from 'react'
import './App.css'

// Icons as inline SVGs
const Icons = {
  GitHub: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  Location: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
    </svg>
  ),
  StackOverflow: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M15 21h-10v-2h10v2zm6-11.665l-1.621-9.335-1.993.346 1.62 9.335 1.994-.346zm-5.964 6.937l-9.746-.975-.186 2.016 9.755.879.177-1.92zm.538-2.587l-9.276-2.608-.526 1.954 9.306 2.5.496-1.846zm1.204-2.413l-8.297-4.864-1.029 1.743 8.298 4.865 1.028-1.744zm1.866-1.467l-5.339-7.829-1.672 1.14 5.339 7.829 1.672-1.14zm-2.644 4.195v8h-12v-8h-2v10h16v-10h-2z"/>
    </svg>
  ),
  Twitter: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Instagram: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  Email: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  )
}

// Avatar component
function Avatar() {
  return (
    <div className="avatar">
      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=oduntan&backgroundColor=b6e3f4" alt="Oduntan Balogun" />
    </div>
  )
}

// Modal component
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  )
}

// Copy email handler
function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const email = 'hello@oduntan.dev'
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      const textArea = document.createElement('textarea')
      textArea.value = email
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (e) {
        console.error('Failed to copy:', e)
      }
      document.body.removeChild(textArea)
    }
  }
  
  return (
    <button className="email-btn" onClick={handleCopy}>
      <Icons.Email />
      <span className="email-text">{email}</span>
      <span className="tooltip">{copied ? 'Copied!' : 'Click to copy'}</span>
    </button>
  )
}

// Social Icon with tooltip
function SocialIcon({ icon: Icon, href }) {
  const label = href.replace('https://', '')
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="social-icon">
      <Icon />
      <span className="tooltip">{label}</span>
    </a>
  )
}

// Header with icons
function Header({ onContactClick }) {
  const links = [
    { icon: Icons.GitHub, href: 'https://github.com' },
    { icon: Icons.StackOverflow, href: 'https://stackoverflow.com' },
    { icon: Icons.Twitter, href: 'https://twitter.com' },
    { icon: Icons.Instagram, href: 'https://instagram.com' },
  ]
  
  const sectors = ['legaltech', 'fintech', 'telecommunications', 'e-commerce', 'startup']
  
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Avatar />
          <div className="header-info">
            <h1 className="name">Oduntan Balogun</h1>
            <p className="title">Fullstack Developer</p>
            <div className="contact-row">
              <div className="contact-links">
                <CopyEmail />
                <span className="contact-item">
                  <Icons.Location />
                  <span>Nigeria</span>
                </span>
              </div>
              <div className="social-icons">
                {links.map((link, i) => (
                  <SocialIcon key={i} icon={link.icon} href={link.href} />
                ))}
              </div>
            </div>
            <ul className="sectors-list">
              {sectors.map((sector, i) => (
                <li key={i} className="sector-item">{sector}</li>
              ))}
            </ul>
            <button className="cta-btn" onClick={onContactClick}>Get in Touch</button>
          </div>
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

// Experience section with Show More
function Experience() {
  const allExperience = [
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
    },
    {
      role: 'Intern Developer',
      company: 'Tech Hub',
      period: '2018 - 2019',
      description: [
        'Assisted in building RESTful APIs',
        'Learned version control with Git',
        'Contributed to open source projects'
      ]
    }
  ]

  const [visibleCount, setVisibleCount] = useState(3)
  const showMore = () => setVisibleCount(allExperience.length)
  const showLess = () => setVisibleCount(3)

  return (
    <section className="section experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-list">
          {allExperience.slice(0, visibleCount).map((exp, i) => (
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
        {allExperience.length > 3 && (
          <button className="show-more-btn" onClick={visibleCount > 3 ? showLess : showMore}>
            {visibleCount > 3 ? 'Show less' : `Show more (${allExperience.length - 3} more)`}
          </button>
        )}
      </div>
    </section>
  )
}

// Open Source section with Show More
function OpenSource() {
  const allProjects = [
    {
      name: 'FastAPI Starter',
      description: 'Production-ready FastAPI template with auth, database, and testing setup.',
      stars: '1.2k',
      language: 'Python',
      link: 'https://github.com'
    },
    {
      name: 'React Hooks Utils',
      description: 'Collection of useful React hooks for common use cases.',
      stars: '850',
      language: 'TypeScript',
      link: 'https://github.com'
    },
    {
      name: 'Django CMS',
      description: 'Lightweight CMS built with Django for simple content management.',
      stars: '2.1k',
      language: 'Python',
      link: 'https://github.com'
    },
    {
      name: 'Python CLI Tool',
      description: 'Command-line utilities for automation tasks.',
      stars: '340',
      language: 'Python',
      link: 'https://github.com'
    },
    {
      name: 'Go API Client',
      description: 'HTTP client library for Go applications.',
      stars: '560',
      language: 'Go',
      link: 'https://github.com'
    }
  ]

  const [visibleCount, setVisibleCount] = useState(3)
  const showMore = () => setVisibleCount(allProjects.length)
  const showLess = () => setVisibleCount(3)

  return (
    <section className="section open-source">
      <div className="container">
        <h2 className="section-title">Open Source</h2>
        <div className="oss-list">
          {allProjects.slice(0, visibleCount).map((project, i) => (
            <a key={i} href={project.link} target="_blank" rel="noopener noreferrer" className="oss-item">
              <div className="oss-header">
                <h3 className="oss-name">{project.name}</h3>
                <span className="oss-stars mono">★ {project.stars}</span>
              </div>
              <p>{project.description}</p>
              <span className="oss-language mono">{project.language}</span>
            </a>
          ))}
        </div>
        {allProjects.length > 3 && (
          <button className="show-more-btn" onClick={visibleCount > 3 ? showLess : showMore}>
            {visibleCount > 3 ? 'Show less' : `Show more (${allProjects.length - 3} more)`}
          </button>
        )}
      </div>
    </section>
  )
}

// Projects section with Show More
function Projects() {
  const allProjects = [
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
    },
    {
      name: 'Weather Dashboard',
      description: 'Beautiful weather application with forecasts and location-based alerts.',
      tech: ['React', 'TypeScript', 'OpenWeather API'],
      link: 'https://github.com'
    },
    {
      name: 'Blog Platform',
      description: 'Content management system for bloggers with markdown support.',
      tech: ['Next.js', 'Prisma', 'PostgreSQL'],
      link: 'https://github.com'
    },
    {
      name: 'Chat Application',
      description: 'Real-time messaging app with end-to-end encryption.',
      tech: ['React', 'Socket.io', 'Express'],
      link: 'https://github.com'
    }
  ]

  const [visibleCount, setVisibleCount] = useState(3)
  const showMore = () => setVisibleCount(allProjects.length)
  const showLess = () => setVisibleCount(3)

  return (
    <section className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="project-list">
          {allProjects.slice(0, visibleCount).map((project, i) => (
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
        {allProjects.length > 3 && (
          <button className="show-more-btn" onClick={visibleCount > 3 ? showLess : showMore}>
            {visibleCount > 3 ? 'Show less' : `Show more (${allProjects.length - 3} more)`}
          </button>
        )}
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

// Contact Modal
function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onClose()
    }, 2000)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="modal-title">Get in Touch</h2>
      {submitted ? (
        <div className="success-message">
          <p>Thanks for your message!</p>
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
    </Modal>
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
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="app">
      <Header onContactClick={() => setModalOpen(true)} />
      <main>
        <Summary />
        <Experience />
        <OpenSource />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer />
      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}

export default App
