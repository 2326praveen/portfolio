# 🎨 Quick Customization Guide

## 🔧 Most Common Customizations

### 1. Update Your Personal Information

**File**: `src/data/portfolio.js`

```javascript
personal: {
  name: "Your Name",           // Change this
  role: "Your Role",            // Change this
  tagline: "Your tagline",      // Change this
  email: "your@email.com",      // Change this
  location: "Your Location",    // Change this
  bio: "Your bio here...",      // Change this
  resume: "/your-resume.pdf",   // Update resume link
  image: "your-image-url",      // Update profile image
}
```

### 2. Update Social Links

**File**: `src/data/portfolio.js`

```javascript
socials: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  email: "mailto:your@email.com",
}
```

### 3. Add Your Projects

**File**: `src/data/portfolio.js`

```javascript
projects: [
  {
    id: 1,
    title: "Your Project Name",
    description: "Project description...",
    image: "https://your-image-url.com/image.jpg",
    tags: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/project",
    demo: "https://your-demo-url.com",
    featured: true,  // Set to true for featured projects
  },
  // Add more projects...
]
```

### 4. Update Your Skills

**File**: `src/data/portfolio.js`

```javascript
skills: [
  {
    category: "Your Category",
    items: [
      { name: "Skill Name", level: 90, icon: "🚀" },
      // Add more skills...
    ]
  }
]
```

### 5. Change Color Scheme

**File**: `tailwind.config.js`

```javascript
colors: {
  primary: {
    400: '#38bdf8',  // Light blue - change this
    500: '#0ea5e9',  // Main blue - change this
    600: '#0284c7',  // Dark blue - change this
  },
  accent: {
    purple: '#a855f7',  // Purple accent - change this
    cyan: '#06b6d4',    // Cyan accent - change this
    pink: '#ec4899',    // Pink accent - change this
  }
}
```

### 6. Update Favicon and Title

**File**: `index.html`

```html
<link rel="icon" type="image/svg+xml" href="/your-favicon.svg" />
<title>Your Name | Your Title</title>
```

### 7. Add Your Experience

**File**: `src/data/portfolio.js`

```javascript
experience: [
  {
    id: 1,
    title: "Your Job Title",
    company: "Company Name",
    location: "Location",
    period: "Start - End",
    description: [
      "Achievement 1",
      "Achievement 2",
      "Achievement 3"
    ],
    type: "experience"
  }
]
```

### 8. Update Education

**File**: `src/data/portfolio.js`

```javascript
education: [
  {
    id: 1,
    title: "Degree Name",
    institution: "University Name",
    degree: "Full Degree Name",
    location: "Location",
    period: "Start - End",
    gpa: "Your GPA",
    description: [
      "Detail 1",
      "Detail 2"
    ],
    type: "education"
  }
]
```

### 9. Change Font

**File**: `src/index.css` (first line)

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;600;700&display=swap');
```

**File**: `tailwind.config.js`

```javascript
fontFamily: {
  sans: ['YourFont', 'system-ui', 'sans-serif'],
  display: ['YourDisplayFont', 'system-ui', 'sans-serif'],
}
```

### 10. Modify Animations

**File**: `tailwind.config.js`

```javascript
animation: {
  'gradient': 'gradient 8s linear infinite',  // Change duration
  'float': 'float 6s ease-in-out infinite',   // Change duration
}
```

## 🖼️ Image Guidelines

### Profile Image
- **Size**: 400x400px minimum
- **Format**: JPG or PNG
- **Aspect Ratio**: 1:1 (square)
- **Quality**: High resolution

### Project Images
- **Size**: 800x600px minimum
- **Format**: JPG or PNG
- **Aspect Ratio**: 4:3 or 16:9
- **Quality**: Web optimized

### Where to Get Free Images
- [Unsplash](https://unsplash.com) - Free stock photos
- [Pexels](https://pexels.com) - Free stock photos
- [Pixabay](https://pixabay.com) - Free images

## 🎯 Quick Tips

### Show Only Featured Projects
In `src/components/Projects.jsx`, change the default filter:
```javascript
const [filter, setFilter] = useState('featured'); // Instead of 'all'
```

### Remove a Section
In `src/App.jsx`, comment out or delete the component:
```javascript
// <Achievements />  // This section won't show
```

### Change Section Order
In `src/App.jsx`, reorder components:
```javascript
<Hero />
<Projects />    // Moved up
<About />       // Moved down
<Skills />
// ... etc
```

### Add a New Section
1. Create component in `src/components/YourSection.jsx`
2. Import in `src/App.jsx`: `import YourSection from './components/YourSection'`
3. Add to JSX: `<YourSection />`

## 🚀 Deploy Your Portfolio

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy!

### Option 2: Netlify
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop your `dist` folder or connect GitHub
4. Deploy!

### Option 3: GitHub Pages
```bash
npm run build
# Upload dist folder to gh-pages branch
```

## 📝 Common Questions

**Q: How do I connect the contact form?**
A: Use services like:
- [EmailJS](https://emailjs.com) - Free email service
- [Formspree](https://formspree.io) - Simple form backend
- [Web3Forms](https://web3forms.com) - Free form API

**Q: How do I add Google Analytics?**
A: Add this to `index.html` in the `<head>` section:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID"></script>
```

**Q: Can I use this for commercial projects?**
A: Yes! This is open source. Customize and use as you wish.

**Q: How do I update the resume link?**
A: Place your PDF in the `public` folder and update the link in `src/data/portfolio.js`

---

Need more help? Check the README.md or PROJECT_SUMMARY.md files!
