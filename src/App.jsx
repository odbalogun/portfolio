import { useState } from 'react'
import './App.css'

// Icons as inline SVGs
const Icons = {
  GitHub: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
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
      <img src="/oduntan_balogun.png" alt="Oduntan Balogun" />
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
  const email = 'oduntan@live.com'
  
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
    { icon: Icons.GitHub, href: 'https://github.com/odbalogun' },
    { icon: Icons.LinkedIn, href: 'https://linkedin.com/in/oduntan-balogun' },
    { icon: Icons.StackOverflow, href: 'https://stackoverflow.com/users/6605785/sigma-b' },
  ]
  
  const sectors = ['fintech', 'telecommunications', 'e-commerce', 'legal tech', 'startup']
  
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Avatar />
          <div className="header-info">
            <h1 className="name">Oduntan Balogun</h1>
            <p className="title">Senior Full Stack Developer</p>
            <div className="contact-row">
              <div className="contact-links">
                <CopyEmail />
                <span className="contact-item">
                  <Icons.Location />
                  <span>Lagos, Nigeria</span>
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
          Senior Full Stack Developer with 9+ years of experience building scalable web 
          applications and data-driven systems using Python (Flask, Django) and React.js. 
          Proven track record in leading cross-functional teams and delivering high-performance 
          solutions across fintech, telecoms, e-commerce, and legal tech. Committed to clean 
          code, automation, and mentoring developers to solve complex technical challenges 
          with simple, efficient architecture.
        </p>
      </div>
    </section>
  )
}

// Experience section with Show More
function Experience() {
  const allExperience = [
    {
      role: 'Senior Software Engineer',
      company: 'Andela',
      period: '',
      description: [
        'Built a Node.js BFF to replace legacy Django backend, improving response times.',
        'Built modern React.js interface, increasing load performance and user satisfaction.',
        'Implemented Sentry monitoring, reducing production incident resolution time by ~58%.',
        'Collaborated cross-functionally to deploy scalable services on Google Cloud.',
        'Enhanced CI/CD pipelines, cutting release time by ~30%.',
        'Integrated Google BigQuery, improving reporting speed by ~60%.',
        'Built real-time job matching and notifications, increasing user engagement by ~30%.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Sarcos Robotics',
      period: '',
      description: [
        'Built and maintained ETL pipelines aggregating Guardian XO & GT utilization data, enabling performance analytics.',
        'Developed Vue.js admin dashboards for fleet management, diagnostics, and configuration.',
        'Designed REST APIs with Flask and AWS Lambda, delivering highly available services with 99.9% uptime.',
        'Partnered with cloud/DevOps teams to deploy serverless ETL and APIs on AWS.',
        'Implemented automated monitoring and alerting, cutting incident detection time by ~50%.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Bridge Financial Technology',
      period: '',
      description: [
        'Leveraged Django ORM to implement complex filtering for financial and portfolio datasets.',
        'Architected GitLab CI/CD pipelines with automated testing and deployments to AWS.',
        'Built Python CLI to orchestrate batch ETL workflows, streamlining data ingestion.',
        'Extended support for long-running workloads using AWS Lambda and AWS Fargate.',
        'Created reusable AWS SAM template, standardizing Lambda deployments.',
        'Managed Dockerized services on AWS EC2, ensuring high availability.',
        'Improved code quality by adding unit tests, reducing production defects.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'KPMG',
      period: '2020 - 2021',
      description: [
        'Developed custom OCR application to extract structured financial data from scanned client statements.',
        'Built Vue.js dashboard MVP for real-time monitoring and visualization of client data.',
        'Designed CI/CD pipeline using Jenkins and Ansible, automating build and deployment.',
        'Containerized application components using Docker for consistent deployments.'
      ]
    },
    {
      role: 'Software Engineer / Team Lead',
      company: 'Carrot Advisory Services',
      period: '2018 - 2019',
      description: [
        'Led cross-functional team (2 devs, 1 designer) to build Flask and Django REST APIs.',
        'Designed Django portals for secure data management.',
        'Automated background tasks using Celery, shell scripts, and Cron.',
        'Platform awarded United Nations-sponsored WSA Innovation Award in 2018.'
      ]
    },
    {
      role: 'Software Engineer / Team Lead',
      company: 'Imaginarium Global Creative',
      period: '2016 - 2018',
      description: [
        'Built modular Python Flask VAS platform for subscriber lifecycle management.',
        'Led development of high-scale SMS/USSD content delivery platforms.',
        'Integrated multiple payment gateways for digital services.',
        'Managed cross-functional team using Clubhouse with CI-based deployments.'
      ]
    },
    {
      role: 'ETL Analyst / Software Engineer',
      company: 'Bluechip Technologies',
      period: '2013 - 2016',
      description: [
        'Provided second-level support for enterprise applications at Etisalat.',
        'Developed mobile subscriber plans using PL/SQL and shell scripts.',
        'Automated loading of large data files into Oracle Exadata Machine.',
        'Wrote PL/SQL procedures for transactional data analysis and reporting.'
      ]
    }
  ]

  const [visibleCount, setVisibleCount] = useState(4)
  const showMore = () => setVisibleCount(allExperience.length)
  const showLess = () => setVisibleCount(4)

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
                {exp.period && <span className="period mono">{exp.period}</span>}
              </div>
              <ul className="description">
                {exp.description.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {allExperience.length > 4 && (
          <button className="show-more-btn" onClick={visibleCount > 4 ? showLess : showMore}>
            {visibleCount > 4 ? 'Show less' : `Show more (${allExperience.length - 4} more)`}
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
      name: 'Matcher Workbench',
      description: 'Internal project at Andela - Node.js BFF with React.js frontend for legacy replacement.',
      tech: ['Node.js', 'React.js', 'Google Cloud', 'Sentry'],
      link: 'https://github.com'
    },
    {
      name: 'Bridge Talent Platform',
      description: 'Flask and React.js MVP scaled to production-grade with BigQuery integration.',
      tech: ['Flask', 'React.js', 'Google BigQuery', 'GCP'],
      link: 'https://github.com'
    },
    {
      name: 'ETL Pipeline System',
      description: 'Vue.js admin dashboards for fleet management and diagnostics.',
      tech: ['Vue.js', 'AWS Lambda', 'Flask', 'ETL'],
      link: 'https://github.com'
    },
    {
      name: 'Financial Data Platform',
      description: 'Django-based platform for financial and portfolio data management.',
      tech: ['Django', 'AWS', 'PostgreSQL', 'Docker'],
      link: 'https://github.com'
    },
    {
      name: 'OCR Application',
      description: 'Custom OCR for extracting financial data from scanned documents.',
      tech: ['Python', 'Vue.js', 'Jenkins', 'Docker'],
      link: 'https://github.com'
    },
    {
      name: 'VAS Platform',
      description: 'Flask VAS platform for telecom subscriber lifecycle management.',
      tech: ['Flask', 'Python', 'Celery', 'SMS/USSD'],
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
      skills: 'Python, JavaScript (ES6+), PHP, Golang, Dart, SQL, PL/SQL'
    },
    {
      name: 'Frameworks',
      skills: 'Flask, Django, FastAPI, React.js, Next.js, Vue.js, Flutter'
    },
    {
      name: 'Databases',
      skills: 'PostgreSQL, MySQL, MongoDB, Oracle 12c, Redis, Elasticsearch'
    },
    {
      name: 'Cloud',
      skills: 'AWS, GCP, Microsoft Azure, Vercel, Serverless'
    },
    {
      name: 'DevOps',
      skills: 'Docker, Kubernetes, Terraform, GitHub Actions, GitLab CI, Jenkins, Ansible'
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
      degree: 'B.Sc. Information & Communication Technology',
      school: 'Crawford University',
      year: 'June 2011'
    },
    {
      degree: 'Microsoft Azure Fundamentals',
      school: 'Microsoft',
      year: 'August 2020'
    }
  ]

  return (
    <section className="section education">
      <div className="container">
        <h2 className="section-title">Education & Certifications</h2>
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
