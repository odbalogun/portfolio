# Portfolio Website Specification

## 1. Project Overview

- **Project Name**: Odun. Portfolio
- **Project Type**: Single-page React Portfolio Website
- **Core Functionality**: A clean, elegant portfolio showcasing a Full Stack Developer's websites, libraries, and web applications
- **Target Users**: Potential employers, clients, and collaborators

---

## 2. UI/UX Specification

### Design Philosophy
A refined, minimal portfolio with a monochrome palette accented by gold. Clean typography and generous whitespace create a premium, editorial feel.

### Color Palette

**Primary Colors:**
- Background Primary: `#0a0a0a` (pure black)
- Background Secondary: `#141414` (soft black)
- Background Tertiary: `#1f1f1f` (elevated surfaces)

**Text Colors:**
- Text Primary: `#ffffff` (white)
- Text Secondary: `#a3a3a3` (medium gray)
- Text Muted: `#737373` (dark gray)

**Accent:**
- Accent Gold: `#d4af37` (classic gold)
- Accent Gold Light: `#e5c158` (light gold for hover)

**Borders:**
- Border: `#2a2a2a` (subtle gray)
- Border Light: `#333333`

### Typography

**Font Families:**
- Headings: "Space Grotesk" - Clean, geometric sans-serif with personality
- Body: "Inter" - Highly readable, neutral sans-serif

**Font Sizes:**
- Hero Name: 72px (desktop), 40px (mobile)
- Section Titles: 40px (desktop), 28px (mobile)
- Body: 16px
- Small: 14px

### Layout Structure

**Page Sections:**
1. **Navigation** - Minimal fixed navbar
2. **Hero** - Full viewport with "Odun." branding
3. **About** - Brief bio and profile
4. **Work** - Filterable project showcase
5. **Skills** - Technical expertise
6. **Experience** - Work history
7. **Contact** - CTA section
8. **Footer** - Minimal footer

### Spacing
- Section Padding: 100px vertical (desktop), 60px (mobile)
- Container Max Width: 1200px
- Component Gap: 32px

---

## 3. Component Specifications

### 3.1 Navigation Bar
- Fixed position, transparent → solid black on scroll
- Logo: "Odun" with gold period ("Odun.")
- Links: About, Work, Skills, Experience, Contact
- Mobile: Hamburger menu

### 3.2 Hero Section
- Full viewport height
- Large "Odun." text with gold period
- Subtitle: "Full Stack Developer"
- Tagline
- CTA button with gold accent
- Scroll indicator

### 3.3 Work Showcase
- Filter tabs: All | Websites | Libraries | Web Apps
- Grid layout: 3 columns (desktop), 2 (tablet), 1 (mobile)
- Project cards with hover effects
- Gold accents on interactive elements

### 3.4 Skills Section
- Clean grid layout
- Category labels with gold accents

### 3.5 Experience Section
- Timeline layout
- Company names in gold

### 3.6 Contact Section
- "Let's Work Together" headline
- Email with gold hover effect
- Social links

---

## 4. Functionality

- Smooth scroll navigation
- Project filtering by category
- Responsive design
- Hover effects with gold accents

---

## 5. Technical

- React + Vite
- Custom CSS (no frameworks)
- Google Fonts: Space Grotesk + Inter
