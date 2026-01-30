# 🚀 Praveen Duggempudi - Portfolio Website

An ultra-modern, award-worthy personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Features stunning glassmorphism design, smooth animations, and a premium dark theme.

## ✨ Features

- **Modern Design**: Glassmorphism UI with dark theme and neon accent colors
- **Smooth Animations**: Powered by Framer Motion for entrance animations and micro-interactions
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **SEO Optimized**: Meta tags, semantic HTML, and accessibility features
- **Performance Focused**: Lazy loading and optimized animations
- **Interactive Sections**:
  - Hero section with animated gradient text and floating elements
  - About Me with stats and interests
  - Skills with animated progress bars
  - Projects showcase with filtering
  - Timeline-based Experience & Education
  - Achievements & Certifications
  - Contact form with animations

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Glassmorphic navbar with scroll effects
│   │   ├── Hero.jsx            # Hero section with gradient text
│   │   ├── About.jsx           # About me section
│   │   ├── Skills.jsx          # Skills with progress bars
│   │   ├── Projects.jsx        # Projects showcase
│   │   ├── Experience.jsx      # Timeline for experience & education
│   │   ├── Achievements.jsx    # Achievements & certifications
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer with social links
│   ├── data/
│   │   └── portfolio.js        # All portfolio data
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles with Tailwind
├── index.html                  # HTML with SEO meta tags
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── package.json               # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Start Development Server

```bash
npm run dev
```

Open your browser and visit: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Update Personal Information

Edit the data in `src/data/portfolio.js`:

- Personal details (name, role, email, bio)
- Social media links
- Skills and proficiency levels
- Projects with images and descriptions
- Experience and education timeline
- Achievements and certifications

### Modify Colors

Update the color scheme in `tailwind.config.js`:

```js
colors: {
  primary: { /* Your primary color shades */ },
  accent: { /* Your accent colors */ }
}
```

## 🌟 Key Design Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradient Text**: Multi-color animated gradient text
- **Smooth Scrolling**: Scroll-based reveal animations
- **Custom Scrollbar**: Themed scrollbar matching the design
- **Floating Elements**: Background decorative elements
- **Timeline View**: Professional experience display

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states for all interactive elements

## 🔧 Performance Optimizations

- Component-based architecture
- Optimized animations with GPU acceleration
- Minimal re-renders

## 👨‍💻 Author

**Praveen Duggempudi**
- Computer Science & AI Student
- Passionate about Web Development, Cloud, and AI Projects

---

Made with ❤️ and React
