# Portfolio Website Specification

## 1. Project Overview

- **Project Name**: Oduntan Balogun Portfolio
- **Project Type**: Single-page React Portfolio Website
- **Core Functionality**: A visually striking portfolio showcasing a fullstack Python React developer's skills, projects, and contact information
- **Target Users**: Potential employers, clients, and collaborators

---

## 2. UI/UX Specification

### Layout Structure

**Page Sections (in order):**
1. **Navigation** - Fixed top navbar with smooth scroll links
2. **Hero** - Full viewport height introduction section
3. **About** - Brief bio and profile image
4. **Skills** - Technical skills showcase
5. **Projects** - Portfolio of work samples
6. **Contact** - Contact form and social links
7. **Footer** - Copyright and quick links

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Background Primary: `#0a0a0f` (deep charcoal black)
- Background Secondary: `#12121a` (slightly lighter)
- Text Primary: `#f5f5f7` (off-white)
- Text Secondary: `#8b8b9a` (muted gray)
- Accent Primary: `#00d4aa` (vibrant teal)
- Accent Secondary: `#ff6b6b` (coral red)
- Accent Tertiary: `#ffd93d` (golden yellow)
- Border/Divider: `#2a2a3a` (subtle purple-gray)

**Typography:**
- Headings: "Syne" (Google Fonts) - Bold, distinctive geometric sans
- Body: "DM Sans" (Google Fonts) - Clean, readable
- Code/Technical: "JetBrains Mono" (Google Fonts) - Monospace for skills
- Hero Name Size: 72px (desktop), 42px (mobile)
- Section Titles: 48px (desktop), 32px (mobile)
- Body Text: 18px
- Small Text: 14px

**Spacing System:**
- Section Padding: 120px vertical (desktop), 80px (mobile)
- Container Max Width: 1200px
- Component Gap: 40px
- Card Padding: 32px

**Visual Effects:**
- Glassmorphism on cards: `backdrop-filter: blur(10px)` with semi-transparent backgrounds
- Gradient accents: Linear gradient using accent colors
- Glow effects: Box shadows with accent colors on hover
- Subtle noise texture overlay on background

### Components

**1. Navigation Bar**
- Fixed position, transparent initially, solid on scroll
- Logo/Name on left: "ODB" in accent color
- Nav links on right: About, Skills, Projects, Contact
- Mobile: Hamburger menu with slide-in drawer
- Hover: Link underlines animate from left to right with accent color

**2. Hero Section**
- Full viewport height (100vh)
- Animated gradient background with floating shapes
- Name: "Oduntan Balogun"
- Title: "Fullstack Python & React Developer"
- Tagline: "Building elegant solutions with code"
- CTA Button: "View My Work" (scrolls to projects)
- Social icons row below CTA
- Scroll indicator at bottom (animated chevron)

**3. About Section**
- Two column layout (image + text)
- Profile placeholder: Stylized avatar/icon with gradient border
- Bio text with highlighted key phrases
- Quick stats: Years of experience, projects completed, etc.

**4. Skills Section**
- Grid layout of skill categories
- Each category as a card with icon
- Skills displayed as tags with hover effects
- Categories: Python, React/Frontend, Backend, Databases, DevOps, Tools

**5. Projects Section**
- Grid of project cards (3 columns desktop, 2 tablet, 1 mobile)
- Project card contains:
  - Project thumbnail/image area (gradient placeholder)
  - Project title
  - Tech stack tags
  - Brief description
  - Links: Live Demo, GitHub
- Hover: Card lifts with shadow, image zooms slightly

**6. Contact Section**
- Centered layout
- Heading: "Let's Work Together"
- Contact form: Name, Email, Message fields
- Submit button with loading state
- Social links: GitHub, LinkedIn, Twitter, Email
- Decorative elements around form

**7. Footer**
- Minimal design
- Copyright text
- Back to top button
- Social icons (small)

### Animations & Interactions

**Page Load:**
- Staggered fade-in for hero elements (name, title, buttons)
- Delay sequence: 0.1s between elements

**Scroll Animations:**
- Sections fade in and slide up on scroll into view
- Use Intersection Observer for triggering

**Hover Effects:**
- Buttons: Scale up 1.05, glow effect
- Cards: Lift with enhanced shadow
- Links: Underline animation
- Social icons: Color change to accent

**Micro-interactions:**
- Navbar background opacity transitions on scroll
- Smooth scroll behavior for all anchor links
- Form field focus states with accent border

---

## 3. Functionality Specification

### Core Features

1. **Smooth Scrolling Navigation**
   - Click nav links to smoothly scroll to sections
   - Active section highlighted in nav

2. **Responsive Design**
   - Fully responsive across all breakpoints
   - Mobile hamburger menu with animated toggle

3. **Project Showcase**
   - Display 4-6 sample projects
   - Each project shows: title, description, tech stack, links

4. **Contact Form**
   - Form validation (required fields, email format)
   - Visual feedback on submission (success message)
   - Note: Form will be UI-only (no backend)

5. **Social Links**
   - GitHub, LinkedIn, Twitter, Email links
   - Open in new tab

### User Interactions

- Click navigation → Smooth scroll to section
- Hover on cards → Lift and glow effect
- Click project link → Open in new tab
- Submit contact form → Show success message
- Click back to top → Scroll to hero

### Data

**Developer Info:**
- Name: Oduntan Balogun
- Title: Fullstack Python & React Developer
- Location: Nigeria (implied by time zone)
- Bio: Passionate developer focused on building scalable web applications

**Skills to Display:**
- Python, Django, Flask, FastAPI
- React, JavaScript, TypeScript, Tailwind CSS
- Node.js, Express
- PostgreSQL, MongoDB, SQLite
- Docker, Git, AWS
- VS Code, Figma

**Sample Projects (placeholders):**
1. E-commerce Platform - Django + React
2. Task Management App - React + Node.js
3. Portfolio CMS - Python + PostgreSQL
4. Real-time Chat App - React + Socket.io
5. Weather Dashboard - React + OpenWeather API

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with teal/coral accents visible
- [ ] Syne font renders for headings
- [ ] Hero section fills viewport with animated background
- [ ] Navigation is fixed and transitions on scroll
- [ ] All sections have proper spacing and alignment
- [ ] Cards have glassmorphism effect
- [ ] Hover effects work on all interactive elements
- [ ] Mobile menu functions correctly
- [ ] Responsive layout works at all breakpoints

### Functional Checkpoints
- [ ] All navigation links scroll smoothly to sections
- [ ] Form validation displays error messages
- [ ] Form shows success message on submit
- [ ] Social links open in new tabs
- [ ] Animations trigger on scroll
- [ ] Page loads without console errors

### Technical Requirements
- [ ] Built with React + Vite
- [ ] CSS modules or styled-components for styling
- [ ] No external UI libraries (custom components only)
- [ ] Optimized images and assets
- [ ] Clean, semantic HTML
