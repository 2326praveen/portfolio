// Portfolio Data
export const portfolioData = {
  // Personal Info
  personal: {
    name: "Praveen Kumar Reddy",
    role: "Computer Science & AI Student",
    tagline: "Building the future with Web Dev, AI, and Cloud",
    email: "duggempudipraveenkumarreddy@gmail.com",
    location: "India",
    bio: "Passionate Computer Science student specializing in AI & Data Science. I love building innovative web applications, exploring cloud technologies, and working on cutting-edge AI projects. Always eager to learn, collaborate, and contribute to impactful solutions.",
    resume: "/resume.pdf",
    image: "/profile.jpg",
  },

  // Social Links
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "mailto:duggempudipraveenkumarreddy@gmail.com",
  },

  // Skills
  skills: [
    {
      category: "Frontend Development",
      items: [
        { name: "React.js", level: 90, icon: "⚛️" },
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "Tailwind CSS", level: 95, icon: "🎨" },
        { name: "TypeScript", level: 80, icon: "📘" },
        { name: "JavaScript", level: 90, icon: "⚡" },
      ]
    },
    {
      category: "Backend & Cloud",
      items: [
        { name: "Node.js", level: 85, icon: "🟢" },
        { name: "Python", level: 90, icon: "🐍" },
        { name: "AWS", level: 75, icon: "☁️" },
        { name: "Docker", level: 80, icon: "🐳" },
        { name: "MongoDB", level: 85, icon: "🍃" },
      ]
    },
    {
      category: "AI & Data Science",
      items: [
        { name: "Machine Learning", level: 85, icon: "🤖" },
        { name: "TensorFlow", level: 80, icon: "🧠" },
        { name: "PyTorch", level: 75, icon: "🔥" },
        { name: "Data Analysis", level: 85, icon: "📊" },
        { name: "NLP", level: 75, icon: "💬" },
      ]
    },
    {
      category: "Tools & Others",
      items: [
        { name: "Git & GitHub", level: 90, icon: "🔧" },
        { name: "VS Code", level: 95, icon: "💻" },
        { name: "Figma", level: 70, icon: "🎨" },
        { name: "Linux", level: 80, icon: "🐧" },
        { name: "Networking", level: 75, icon: "🌐" },
      ]
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "AI-Powered Chat Application",
      description: "Real-time chat app with AI-powered chatbot integration using GPT-4, built with React, Node.js, and Socket.io",
      image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800&h=600&fit=crop",
      tags: ["React", "Node.js", "OpenAI", "Socket.io", "MongoDB"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: true,
    },
    {
      id: 2,
      title: "Cloud-Based File Storage",
      description: "Scalable file storage solution with AWS S3, featuring secure authentication, file sharing, and real-time synchronization",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop",
      tags: ["React", "AWS S3", "Node.js", "Express", "PostgreSQL"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: true,
    },
    {
      id: 3,
      title: "Smart Campus Navigator",
      description: "ML-based navigation system for college campus with AR features, real-time crowd density analysis, and optimal route suggestions",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop",
      tags: ["Python", "TensorFlow", "React Native", "Firebase"],
      github: "https://github.com",
      featured: true,
    },
    {
      id: 4,
      title: "E-Commerce Analytics Dashboard",
      description: "Comprehensive analytics platform for e-commerce with predictive sales forecasting and customer behavior insights",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      tags: ["Next.js", "Python", "Pandas", "Chart.js", "PostgreSQL"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: false,
    },
    {
      id: 5,
      title: "Network Security Scanner",
      description: "Automated network vulnerability scanner with real-time threat detection and detailed security reports",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
      tags: ["Python", "Scapy", "Flask", "React"],
      github: "https://github.com",
      featured: false,
    },
    {
      id: 6,
      title: "Sentiment Analysis Tool",
      description: "NLP-powered sentiment analysis for social media with visualization dashboards and trend predictions",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      tags: ["Python", "NLTK", "FastAPI", "React", "D3.js"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: false,
    }
  ],

  // Experience
  experience: [
    {
      id: 1,
      title: "Software Development Intern",
      company: "Tech Innovations Inc.",
      location: "Remote",
      period: "Jun 2025 - Aug 2025",
      description: [
        "Developed responsive web applications using React and Tailwind CSS",
        "Implemented RESTful APIs with Node.js and Express",
        "Collaborated with cross-functional teams in Agile environment",
        "Improved application performance by 40% through code optimization"
      ],
      type: "experience"
    },
    {
      id: 2,
      title: "Machine Learning Research Assistant",
      company: "University AI Lab",
      location: "On-site",
      period: "Jan 2025 - May 2025",
      description: [
        "Researched novel approaches in computer vision and NLP",
        "Published paper on efficient neural network architectures",
        "Developed ML models achieving 92% accuracy on benchmark datasets",
        "Mentored junior students in deep learning concepts"
      ],
      type: "experience"
    },
    {
      id: 3,
      title: "Open Source Contributor",
      company: "Various Projects",
      location: "Remote",
      period: "2024 - Present",
      description: [
        "Contributed to popular open-source projects on GitHub",
        "Fixed bugs and implemented new features in React ecosystem",
        "Maintained documentation and reviewed pull requests",
        "Active community member with 500+ contributions"
      ],
      type: "experience"
    }
  ],

  // Education
  education: [
    {
      id: 1,
      title: "Bachelor of Technology",
      institution: "University Name",
      degree: "Computer Science & Engineering (AI & Data Science)",
      location: "India",
      period: "2023 - 2027",
      gpa: "9.2/10",
      description: [
        "Specialization in Artificial Intelligence and Data Science",
        "Relevant coursework: Machine Learning, Deep Learning, Cloud Computing, Web Development",
        "Active member of Coding Club and AI Research Group",
        "Dean's List for academic excellence"
      ],
      type: "education"
    },
    {
      id: 2,
      title: "High School",
      institution: "ABC High School",
      degree: "Science Stream (PCM + Computer Science)",
      location: "India",
      period: "2021 - 2023",
      gpa: "95%",
      description: [
        "Focused on Mathematics, Physics, and Computer Science",
        "Led school robotics team to state-level competition",
        "Received award for excellence in Computer Science"
      ],
      type: "education"
    }
  ],

  // Achievements & Certifications
  achievements: [
    {
      id: 1,
      title: "1st Place - National Hackathon 2025",
      issuer: "Tech Giants",
      date: "Dec 2025",
      description: "Built an AI-powered healthcare solution in 24 hours",
      icon: "🏆"
    },
    {
      id: 2,
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "Nov 2025",
      description: "Professional-level cloud architecture certification",
      icon: "☁️"
    },
    {
      id: 3,
      title: "Google Cloud Professional",
      issuer: "Google Cloud",
      date: "Oct 2025",
      description: "Certified in Google Cloud Platform services",
      icon: "🎓"
    },
    {
      id: 4,
      title: "Winner - Smart India Hackathon",
      issuer: "Government of India",
      date: "Aug 2025",
      description: "Developed innovative solution for government challenge",
      icon: "🥇"
    },
    {
      id: 5,
      title: "TensorFlow Developer Certificate",
      issuer: "Google",
      date: "Jul 2025",
      description: "Proficiency in building ML models with TensorFlow",
      icon: "🧠"
    },
    {
      id: 6,
      title: "Research Paper Published",
      issuer: "IEEE Conference",
      date: "Jun 2025",
      description: "Published research on efficient neural architectures",
      icon: "📄"
    }
  ]
};
