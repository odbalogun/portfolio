import { useState, useEffect, useRef } from 'react'
import './App.css'

// Custom hook for animated counter
function useCountUp(end, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldStart) return

    let startTime = null
    let animationFrame

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(step)
      }
    }

    animationFrame = requestAnimationFrame(step)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [end, duration, shouldStart])

  return count
}

// Custom hook for scroll animation
function useScrollAnimation(threshold = 0.1) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold }
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [threshold])

  return [ref, isVisible]
}

// Icons
const Icons = {
  GitHub: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  LinkedIn: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  StackOverflow: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M15 21h-10v-2h10v2zm6-11.665l-1.621-9.335-1.993.346 1.62 9.335 1.994-.346zm-5.964 6.937l-9.746-.975-.186 2.016 9.755.879.177-1.92zm.538-2.587l-9.276-2.608-.526 1.954 9.306 2.5.496-1.846zm1.204-2.413l-8.297-4.864-1.029 1.743 8.298 4.865 1.028-1.744zm1.866-1.467l-5.339-7.829-1.672 1.14 5.339 7.829 1.672-1.14zm-2.644 4.195v8h-12v-8h-2v10h16v-10h-2z"/>
    </svg>
  ),
  Email: ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  ),
  ExternalLink: ({ size = 14 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
    </svg>
  ),
  ArrowRight: ({ size = 16 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  ),
  Download: ({ size = 16 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
    </svg>
  ),
  ChevronDown: ({ size = 16 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M6 9l6 6 6-6"/>
    </svg>
  ),
  ChevronLeft: ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M15 18l-6-6 6-6"/>
    </svg>
  ),
  ChevronRight: ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M9 18l6-6-6-6"/>
    </svg>
  ),
  Close: ({ size = 24 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M18 6L6 18M6 6l12 12"/>
    </svg>
  ),
  Code: ({ size = 48 }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width={size} height={size}>
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>
    </svg>
  )
}

// Navigation Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <a href="#" className="navbar-logo">Odun<span className="period">.</span></a>
          <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
            {navLinks.map(link => (
              <button 
                key={link.id} 
                className="navbar-link"
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            ))}
          </div>
          <button 
            className={`navbar-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

// Hero Section Component
function Hero() {
  const socialLinks = [
    { icon: Icons.GitHub, href: 'https://github.com/odbalogun', label: 'GitHub' },
    { icon: Icons.LinkedIn, href: 'https://linkedin.com/in/oduntan-balogun', label: 'LinkedIn' },
    { icon: Icons.StackOverflow, href: 'https://stackoverflow.com/users/6605785/sigma-b', label: 'StackOverflow' },
  ]

  const scrollToWork = () => {
    const element = document.getElementById('work')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-image">
            <img src="/assets/oduntan_balogun.jpeg" alt="Odun" />
          </div>
          <p className="hero-greeting">Hello, I'm</p>
          <div className="hero-logo">
            Odun Balogun
          </div>
          <p className="hero-tagline">I build things for the web. Welcome to my corner of the Internet.</p>
          <button className="hero-cta" onClick={scrollToWork}>
            View My Work
            <Icons.ArrowRight />
          </button>
          <div className="hero-socials">
            {socialLinks.map((social, index) => (
              <a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social"
                title={social.label}
              >
                <social.icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <Icons.ChevronDown />
      </div>
    </section>
  )
}

// About Section
function About() {
  const [ref, isVisible] = useScrollAnimation()
  const yearsCount = useCountUp(9, 1500, isVisible)
  const projectsCount = useCountUp(35, 1500, isVisible)
  const clientsCount = useCountUp(20, 1500, isVisible)
  
  return (
    <section ref={ref} className={`section about fade-in ${isVisible ? 'visible' : ''}`} id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <img src="/assets/oduntan_balogun.jpeg" alt="Oduntan Balogun" />
          </div>
          <div className="about-text">
            <h2>A bit about me</h2>
            <p>
              I've been building things on the web for over 9 years now. It all started 
              with a curiosity about how things work under the hood, and that curiosity 
              turned into a career I genuinely love.
            </p>
            <p>
              These days, I spend most of my time with Python and React — crafting 
              applications that (hopefully) make people's lives a little easier. I've 
              worked across fintech, telecoms, e-commerce, and legal tech, but what 
              really matters to me is building something meaningful.
            </p>
            <p>
              When I'm not coding, you'll probably find me exploring new tech, 
              mentoring fellow developers, or trying to write code that future me 
              won't hate. Nice to meet you!
            </p>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">{yearsCount}+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat">
                <div className="stat-number">{projectsCount}+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat">
                <div className="stat-number">{clientsCount}+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Project Modal Component
function ProjectModal({ project, isOpen, onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  if (!isOpen || !project) return null
  
  const slides = project.images || []
  const totalSlides = slides.length || 1
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content project-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <Icons.Close size={24} />
        </button>
        
        {totalSlides > 1 && (
          <div className="carousel">
            <button className="carousel-btn carousel-prev" onClick={prevSlide}>
              <Icons.ChevronLeft size={24} />
            </button>
            <div className="carousel-slide">
              <div className="carousel-image" style={{ background: 'var(--bg-tertiary)' }}>
                {slides[currentSlide] ? (
                  <img src={slides[currentSlide]} alt={`${project.name} ${currentSlide + 1}`} />
                ) : (
                  <Icons.Code size={64} />
                )}
              </div>
            </div>
            <button className="carousel-btn carousel-next" onClick={nextSlide}>
              <Icons.ChevronRight size={24} />
            </button>
            {totalSlides > 1 && (
              <div className="carousel-dots">
                {slides.map((_, idx) => (
                  <button 
                    key={idx} 
                    className={`carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        
        <div className="modal-body">
          <span className={`project-category ${project.category}`}>
            {project.categoryLabel}
          </span>
          <h2 className="modal-title">{project.name}</h2>
          <p className="modal-description">{project.fullDescription}</p>
          
          <div className="modal-section">
            <h3>Key Features</h3>
            <ul className="feature-list">
              {project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
          
          <div className="modal-section">
            <h3>Technologies</h3>
            <div className="project-tech">
              {project.tech.map((t, idx) => (
                <span key={idx} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>
          
          <div className="modal-links">
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hero-cta">
              <Icons.ExternalLink size={16} />
              Live Demo
            </a>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Icons.GitHub size={16} />
              View Code
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

// Work Showcase with Filtering
function Work() {
  const [ref, isVisible] = useScrollAnimation()
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      name: 'E-Commerce Platform',
      category: 'webapp',
      categoryLabel: 'Web Application',
      description: 'Full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.',
      fullDescription: 'A comprehensive e-commerce solution built for modern retail businesses. This platform provides a seamless shopping experience with advanced inventory tracking, secure payment processing, and a powerful admin dashboard for store management.',
      tech: ['Django', 'React', 'PostgreSQL', 'Stripe', 'Redis'],
      features: [
        'Secure payment processing with Stripe',
        'Real-time inventory management',
        'User authentication and authorization',
        'Order tracking and management',
        'Admin dashboard with analytics',
        'Email notifications'
      ],
      images: [
        'https://picsum.photos/seed/ecommerce1/800/450',
        'https://picsum.photos/seed/ecommerce2/800/450',
        'https://picsum.photos/seed/ecommerce3/800/450'
      ],
      demo: 'https://github.com',
      github: 'https://github.com'
    },
    {
      name: 'Task Management App',
      category: 'webapp',
      categoryLabel: 'Web Application',
      description: 'Real-time task management application with team collaboration, drag-and-drop boards, and notifications.',
      fullDescription: 'A collaborative task management application designed for teams to organize, track, and manage their work efficiently. Features real-time updates and intuitive drag-and-drop interface.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
      features: [
        'Real-time collaboration',
        'Drag-and-drop task boards',
        'Team workspaces',
        'Task assignments and comments',
        'Due dates and reminders',
        'Activity timeline'
      ],
      images: [
        'https://picsum.photos/seed/task1/800/450',
        'https://picsum.photos/seed/task2/800/450',
        'https://picsum.photos/seed/task3/800/450'
      ],
      demo: 'https://github.com',
      github: 'https://github.com'
    },
    {
      name: 'FastAPI Starter Kit',
      category: 'library',
      categoryLabel: 'Library',
      description: 'Production-ready FastAPI template with authentication, database setup, and testing infrastructure.',
      fullDescription: 'A comprehensive starting point for building production-grade APIs with FastAPI. Includes best practices for authentication, database integration, testing, and deployment.',
      tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Pytest', 'JWT'],
      features: [
        'JWT authentication',
        'Database integration (SQLAlchemy)',
        'CRUD operations scaffolding',
        'Automated testing setup',
        'API documentation',
        'Docker support'
      ],
      images: [
        'https://picsum.photos/seed/fastapi1/800/450',
        'https://picsum.photos/seed/fastapi2/800/450'
      ],
      demo: 'https://github.com',
      github: 'https://github.com'
    },
    {
      name: 'Portfolio CMS',
      category: 'website',
      categoryLabel: 'Website',
      description: 'Content management system designed for portfolios with markdown support and SEO optimization.',
      fullDescription: 'A lightweight, elegant content management system built specifically for creative professionals to showcase their work. Features markdown support, custom themes, and built-in SEO tools.',
      tech: ['Django', 'PostgreSQL', 'AWS S3', 'Markdown'],
      features: [
        'Markdown content support',
        'Customizable themes',
        'SEO optimization tools',
        'Media management',
        'Blog functionality',
        'Contact forms'
      ],
      images: [
        'https://picsum.photos/seed/portfolio1/800/450',
        'https://picsum.photos/seed/portfolio2/800/450',
        'https://picsum.photos/seed/portfolio3/800/450'
      ],
      demo: 'https://github.com',
      github: 'https://github.com'
    },
    {
      name: 'Weather Dashboard',
      category: 'website',
      categoryLabel: 'Website',
      description: 'Beautiful weather dashboard with forecasts, maps, and historical data visualization.',
      fullDescription: 'An interactive weather application that provides current conditions, forecasts, and historical weather data with beautiful visualizations and maps.',
      tech: ['React', 'OpenWeather API', 'Chart.js', 'Leaflet'],
      features: [
        'Current weather display',
        '7-day forecast',
        'Historical data charts',
        'Interactive maps',
        'Location search',
        'Weather alerts'
      ],
      images: [
        'https://picsum.photos/seed/weather1/800/450',
        'https://picsum.photos/seed/weather2/800/450',
        'https://picsum.photos/seed/weather3/800/450'
      ],
      demo: 'https://github.com',
      github: 'https://github.com'
    },
    {
      name: 'Django Utils',
      category: 'library',
      categoryLabel: 'Library',
      description: 'Collection of reusable Django utilities for common web development patterns.',
      fullDescription: 'A Python package containing reusable Django utilities for common patterns including custom managers, decorators, middleware, and template tags.',
      tech: ['Python', 'Django', 'DRF'],
      features: [
        'Custom model managers',
        'API rate limiting',
        'Caching utilities',
        'Template filters',
        'Logging configuration',
        'Testing utilities'
      ],
      images: [
        'https://picsum.photos/seed/django1/800/450',
        'https://picsum.photos/seed/django2/800/450'
      ],
      demo: 'https://github.com',
      github: 'https://github.com'
    }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section ref={ref} className={`section work fade-in ${isVisible ? 'visible' : ''}`} id="work">
      <div className="container">
        <h2 className="section-title">My Work</h2>
        <p className="section-subtitle">A showcase of websites, libraries, and web applications</p>
        
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-tab ${filter === 'website' ? 'active' : ''}`}
            onClick={() => setFilter('website')}
          >
            Websites
          </button>
          <button 
            className={`filter-tab ${filter === 'library' ? 'active' : ''}`}
            onClick={() => setFilter('library')}
          >
            Libraries
          </button>
          <button 
            className={`filter-tab ${filter === 'webapp' ? 'active' : ''}`}
            onClick={() => setFilter('webapp')}
          >
            Web Apps
          </button>
        </div>

        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={index} 
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-thumbnail">
                <div className="project-thumbnail-icon">
                  <Icons.Code />
                </div>
              </div>
              <div className="project-info">
                <span className={`project-category ${project.category}`}>
                  {project.categoryLabel}
                </span>
                <h3 className="project-title">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>
                    {project.name}
                    <Icons.ExternalLink size={12} />
                  </a>
                </h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link" onClick={e => e.stopPropagation()}>
                    <Icons.ExternalLink size={14} />
                    Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" onClick={e => e.stopPropagation()}>
                    <Icons.GitHub size={14} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <ProjectModal 
          project={selectedProject} 
          isOpen={!!selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      </div>
    </section>
  )
}

// Skills Section
function Skills() {
  const [ref, isVisible] = useScrollAnimation()
  const skillCategories = [
    {
      name: 'Languages',
      skills: 'Python, JavaScript, TypeScript, Go, PHP, SQL, PL/SQL'
    },
    {
      name: 'Frameworks',
      skills: 'Django, Flask, FastAPI, React, Next.js, Vue.js'
    },
    {
      name: 'Databases',
      skills: 'PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch'
    },
    {
      name: 'Cloud & DevOps',
      skills: 'AWS, GCP, Azure, Docker, Kubernetes, CI/CD'
    },
    {
      name: 'Tools',
      skills: 'Git, Linux, Nginx, Terraform, Ansible'
    }
  ]

  return (
    <section ref={ref} className={`section skills fade-in ${isVisible ? 'visible' : ''}`} id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">Technologies I work with</p>
        
        <div className="skills-grid">
          {skillCategories.map((cat, index) => (
            <div key={index} className="skill-card">
              <h3>{cat.name}</h3>
              <p>{cat.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Section
function Experience() {
  const [ref, isVisible] = useScrollAnimation()
  const experiences = [
    {
      role: 'Senior Software Engineer',
      company: 'Andela',
      period: '2022 - Present',
      description: [
        'Built Node.js BFF to replace legacy Django backend, improving response times.',
        'Implemented Sentry monitoring, reducing incident resolution time by ~58%.',
        'Integrated Google BigQuery, improving reporting speed by ~60%.',
        'Enhanced CI/CD pipelines, cutting release time by ~30%.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Sarcos Robotics',
      period: '2021 - 2022',
      description: [
        'Built ETL pipelines for fleet analytics with 99.9% uptime.',
        'Developed Vue.js admin dashboards for fleet management.',
        'Designed REST APIs with Flask and AWS Lambda.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Bridge Financial Technology',
      period: '2020 - 2021',
      description: [
        'Leveraged Django ORM for complex financial datasets.',
        'Architected GitLab CI/CD pipelines with AWS deployments.',
        'Created reusable AWS SAM templates for Lambda deployments.'
      ]
    },
    {
      role: 'Software Engineer / Team Lead',
      company: 'Carrot Advisory Services',
      period: '2018 - 2019',
      description: [
        'Led team of 3 developers to build Flask and Django REST APIs.',
        'Platform awarded UN-sponsored WSA Innovation Award in 2018.'
      ]
    },
    {
      role: 'Software Engineer',
      company: 'Imaginarium Global Creative',
      period: '2016 - 2018',
      description: [
        'Built Flask VAS platform for telecom subscriber management.',
        'Led high-scale SMS/USSD content delivery platforms.'
      ]
    }
  ]

  const [visibleCount, setVisibleCount] = useState(3)

  return (
    <section ref={ref} className={`section experience fade-in ${isVisible ? 'visible' : ''}`} id="experience">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Experience</h2>
            <p className="section-subtitle">My professional journey</p>
          </div>
          <a 
            href="/assets/OduntanBalogunResumeV10_2.pdf" 
            download="OduntanBalogunResume.pdf"
            className="hero-cta"
          >
            <Icons.Download size={18} />
            Download Resume
          </a>
        </div>
        
        <div className="experience-list">
          {experiences.slice(0, visibleCount).map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="exp-info">
                <span className="exp-period">{exp.period}</span>
                <h3 className="exp-role">{exp.role}</h3>
                <p className="exp-company">{exp.company}</p>
              </div>
              <ul className="exp-description">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {experiences.length > 3 && (
          <button 
            className="show-more-btn" 
            onClick={() => setVisibleCount(prev => prev === 3 ? experiences.length : 3)}
          >
            {visibleCount === 3 ? `Show more (${experiences.length - 3} more)` : 'Show less'}
          </button>
        )}
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  const [ref, isVisible] = useScrollAnimation()
  const socialLinks = [
    { icon: Icons.GitHub, href: 'https://github.com/odbalogun', label: 'GitHub' },
    { icon: Icons.LinkedIn, href: 'https://linkedin.com/in/oduntan-balogun', label: 'LinkedIn' },
    { icon: Icons.StackOverflow, href: 'https://stackoverflow.com/users/6605785/sigma-b', label: 'StackOverflow' },
    { icon: Icons.Email, href: 'mailto:oduntan@live.com', label: 'Email' },
  ]

  return (
    <section ref={ref} className={`section contact fade-in ${isVisible ? 'visible' : ''}`} id="contact">
      <div className="container">
        <div className="contact-content">
          <h2>Let's Work Together</h2>
          <p>Have a project in mind? I'd love to hear about it. Let's create something amazing.</p>
          
          <a href="mailto:oduntan@live.com" className="contact-email">
            <Icons.Email size={24} />
            oduntan@live.com
          </a>

          <div className="contact-socials">
            {socialLinks.map((social, index) => (
              <a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
                title={social.label}
              >
                <social.icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  const socialLinks = [
    { icon: Icons.GitHub, href: 'https://github.com/odbalogun', label: 'GitHub' },
    { icon: Icons.LinkedIn, href: 'https://linkedin.com/in/oduntan-balogun', label: 'LinkedIn' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Oduntan Balogun. All rights reserved.</p>
          <div className="footer-socials">
            {socialLinks.map((social, i) => (
              <a 
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                title={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
          <button className="back-to-top" onClick={scrollToTop}>
            Back to top
            <Icons.ArrowRight size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
