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
    image: "/profile1.jpg",
  },

  // Social Links
  socials: {
    github: "https://github.com/2326praveen",
    linkedin: "https://www.linkedin.com/in/d-praveen-kumar-reddy/",
    email: "mailto:duggempudipraveenkumarreddy@gmail.com",
  },

  // Skills
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python", level: 90, icon: "🐍" },
        { name: "C", level: 75, icon: "⚙️" },
        { name: "HTML", level: 90, icon: "🌐" },
        { name: "CSS", level: 85, icon: "🎨" },
        { name: "JavaScript", level: 88, icon: "⚡" },
      ]
    },
    {
      category: "Frameworks",
      items: [
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "React.js", level: 88, icon: "⚛️" },
        { name: "Pandas", level: 85, icon: "🐼" },
        { name: "NumPy", level: 82, icon: "🔢" },
        { name: "Matplotlib", level: 80, icon: "📊" },
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "Jupyter Notebook", level: 88, icon: "📓" },
        { name: "VS Code", level: 95, icon: "💻" },
        { name: "GitHub", level: 90, icon: "🔧" },
      ]
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "Crop Disease Prediction",
      description: "AI-powered web application for detecting diseases in rice and pulse crops using deep learning and computer vision",
      problem: "Farmers lack accessible tools to quickly identify crop diseases in rice and pulse crops, leading to delayed treatment and crop loss",
      solution: "Built a Streamlit web app with a CNN (ResNet18) using PyTorch that classifies diseases in rice and pulse crops from uploaded images, featuring user authentication, batch processing, treatment recommendations, and an integrated chatbot powered by Botpress",
      tech: ["Python", "PyTorch", "CNN", "Streamlit", "Botpress", "SQLite", "PIL"],
      impact: "Classifies 3 disease types with confidence scores and provides actionable treatment advice",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/crop-disease-prediction",
      featured: true,
    },
    {
      id: 2,
      title: "Social Media Platform",
      description: "Full-stack social networking app with real-time chat, posts, stories, and follow system",
      problem: "Building a modern social experience requires seamless real-time features and secure authentication",
      solution: "Developed a Next.js social media platform with Firebase backend, featuring real-time messaging, story posting, user follow system, and responsive Tailwind UI",
      tech: ["Next.js", "JavaScript", "Firebase", "Tailwind CSS"],
      impact: "Complete social media experience with real-time chat and interactive feed",
      image: "/connectra-logo.svg",
      github: "https://github.com/2326praveen/social_media_platform",
      featured: true,
    },
    {
      id: 3,
      title: "Travel Booking App",
      description: "Modern Angular application for browsing destinations, viewing travel packages, and booking trips",
      problem: "Travel planning is fragmented across multiple platforms with no unified booking experience",
      solution: "Built a full-featured Angular 21 app with destination browsing, package details, booking forms with validation, user dashboard, and responsive Angular Material UI",
      tech: ["Angular", "TypeScript", "Angular Material", "RxJS", "Vitest"],
      impact: "End-to-end travel booking flow with real-time price calculation and booking management",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/Travel-Booking-app",
      featured: true,
    },
    {
      id: 4,
      title: "Heart Disease Prediction",
      description: "ML-based system that predicts the risk of heart disease using medical data such as age, cholesterol, and blood pressure",
      problem: "Early detection of heart disease is critical but manual diagnosis is time-consuming and error-prone",
      solution: "Trained Logistic Regression, SVM, Random Forest, and XGBoost models for high accuracy and deployed them in an interactive Streamlit web app for real-time prediction",
      tech: ["Python", "Scikit-learn", "XGBoost", "Streamlit", "Pandas", "NumPy"],
      impact: "Interactive real-time prediction app with multiple ML models for optimal accuracy",
      image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/Disease_Prediction",
      featured: true,
    },
    {
      id: 5,
      title: "Credit Model",
      description: "ML pipeline that predicts creditworthiness using financial data and ensemble methods",
      problem: "Loan approval decisions need data-driven models to assess creditworthiness accurately and fairly",
      solution: "Built classification models using Logistic Regression, Decision Tree, and Random Forest to analyze financial features and predict loan approval outcomes",
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      impact: "Analyzes financial data to predict creditworthiness for loan approval decisions",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/credit_model",
      featured: true,
    },
    {
      id: 6,
      title: "Employee Management App",
      description: "Angular-based employee management system with CRUD operations and dashboard",
      problem: "Organizations need efficient tools to manage employee data and workflows",
      solution: "Developed a clean Angular application with employee listing, creation, editing, and deletion features using TypeScript and component-based architecture",
      tech: ["Angular", "TypeScript", "HTML", "CSS"],
      impact: "Streamlined employee data management with intuitive UI",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/employeeapp",
      featured: false,
    },
    {
      id: 7,
      title: "Task Management App",
      description: "Angular task management application with modern control flow syntax",
      problem: "Teams need a lightweight tool to organize, track, and manage tasks efficiently",
      solution: "Built an Angular app using modern @for syntax, component-based architecture, and clean UI for task creation and management",
      tech: ["Angular", "TypeScript", "HTML", "CSS"],
      impact: "Clean task management interface with modern Angular patterns",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/task_managment_app",
      featured: false,
    },
    {
      id: 8,
      title: "Holiday Planner",
      description: "Web app for vacation planning with destination search, activity planning, and budget tracking",
      problem: "Vacation planning involves juggling destinations, activities, and budgets across multiple tools",
      solution: "Created an interactive web app where users can search destinations, plan activities, and track travel budgets in real time",
      tech: ["HTML", "CSS", "JavaScript"],
      impact: "Unified vacation planning experience with real-time budget tracking",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/holidayplanner",
      featured: false,
    },
    {
      id: 9,
      title: "Movie Info Page",
      description: "Responsive single-page movie tribute with dark-themed design and modern CSS layouts",
      problem: "Showcasing movie information attractively requires responsive design and visual hierarchy",
      solution: "Designed a dark-themed responsive movie tribute page using Flexbox and Grid layouts with full-width banner and cast section",
      tech: ["HTML", "CSS", "Flexbox", "Grid"],
      impact: "Pixel-perfect responsive design with modern CSS techniques",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/Movie-Info-Page",
      featured: false,
    },
    {
      id: 10,
      title: "Weather Info Card UI",
      description: "Weather dashboard displaying conditions for multiple cities with frosted glass design",
      problem: "Weather data should be presented in a visually appealing and easy-to-scan format",
      solution: "Built a weather dashboard with frosted glass UI design showing conditions for multiple cities using clean HTML and CSS",
      tech: ["HTML", "CSS"],
      impact: "Beautiful frosted glass UI with multi-city weather display",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop",
      github: "https://github.com/2326praveen/Weather-Info-Card-UI",
      featured: false,
    },
  ],

  // Experience
  experience: [
    {
      id: 1,
      title: "Virtual Intern – AI & ML",
      company: "Infosys Springboard",
      location: "Virtual",
      period: "2025",
      description: [
        "Designed and implemented an AI-powered system for automated disease detection in rice and pulse crops using leaf images",
        "Collected, annotated, and preprocessed image datasets to enhance classification accuracy",
        "Trained and evaluated ML models including CNN (ResNet18) for multi-class disease prediction",
        "Developed a Streamlit-based web application with secure user authentication and image upload",
        "Integrated an intelligent chatbot using Botpress for disease insights and crop care guidance",
        "Conducted end-to-end testing, validation, and documentation ensuring scalability and reliability"
      ],
      type: "experience"
    }
  ],

  // Education
  education: [
    {
      id: 1,
      title: "B.Tech – Computer Science & Engineering (AI & ML)",
      institution: "Christ University, Bangalore",
      degree: "Computer Science & Engineering (AI & ML)",
      location: "Bangalore, India",
      period: "2024 – 2028",
      gpa: "CPI: 3.83 / 4.00",
      description: [
        "Specialization in Artificial Intelligence and Machine Learning",
        "Relevant coursework: Machine Learning, Deep Learning, Data Structures, Web Development",
      ],
      type: "education"
    },
    {
      id: 2,
      title: "HSC (BIEAP) – MPC",
      institution: "SR Junior College",
      degree: "Physics, Chemistry, Mathematics",
      location: "Andhra Pradesh, India",
      period: "2024",
      gpa: "95.3%",
      description: [
        "Completed higher secondary education with a focus on Mathematics and Sciences",
      ],
      type: "education"
    },
    {
      id: 3,
      title: "SSC (BSEAP)",
      institution: "G.N.R Model School",
      degree: "Secondary School Certificate",
      location: "Andhra Pradesh, India",
      period: "2022",
      gpa: "90.8%",
      description: [
        "Secured distinction with strong academic performance across all subjects",
      ],
      type: "education"
    }
  ],

  // Achievements & Certifications
  achievements: [
    {
      id: 1,
      title: "Frontend UI and UX Developer",
      issuer: "L&T EduTech",
      date: "Feb 2026",
      description: "Certified in Front-End Development, UI and UX design",
      icon: "🎨"
    },
    {
      id: 2,
      title: "AWS Cloud Practitioner Essentials",
      issuer: "AWS Training Online",
      date: "Feb 2026",
      description: "Fundamentals of AWS cloud services and architecture",
      icon: "☁️"
    },
    {
      id: 3,
      title: "Red Hat System Administration I",
      issuer: "Red Hat Training & Certification Center",
      date: "Dec 2025",
      description: "Linux system administration and management essentials",
      icon: "🐧"
    },
    {
      id: 4,
      title: "Getting Started with Linux Fundamentals",
      issuer: "Red Hat Training & Certification Center",
      date: "Aug 2025",
      description: "Core Linux concepts and command-line proficiency",
      icon: "💻"
    },
    {
      id: 5,
      title: "Solutions Architecture Job Simulation",
      issuer: "Forage",
      date: "Jul 2025",
      description: "Hands-on AWS solutions architecture simulation",
      icon: "🏗️"
    },
    {
      id: 6,
      title: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      date: "Jun 2025",
      description: "AI concepts, machine learning foundations, and real-world use cases",
      icon: "🤖"
    },
    {
      id: 7,
      title: "Introduction to Data Science",
      issuer: "Infosys Springboard",
      date: "Jun 2025",
      description: "Foundations of data science, analytics, and data-driven decision making",
      icon: "📊"
    },
    {
      id: 8,
      title: "Python",
      issuer: "Infosys Springboard",
      date: "Apr 2025",
      description: "Python programming language proficiency and application development",
      icon: "🐍"
    },
    {
      id: 9,
      title: "Career Essentials in Generative AI",
      issuer: "Microsoft & LinkedIn",
      date: "Nov 2024",
      description: "Generative AI fundamentals, ethics, and career applications",
      icon: "🧠"
    }
  ]
};
