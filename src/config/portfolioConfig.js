// src/config/portfolioConfig.js

export const portfolioConfig = {
  personalInfo: {
    name: "Bindu Makam",
    firstName: "Bindu",
    lastName: "Makam",
    location: "Andhra Pradesh, India",
    responseTime: "Within 24 Hours",
    lastResumeUpdate: "June 2026",
    availabilityStatus: "Open to Opportunities",
    availabilityItems: [
      { title: "Internships", status: "Active Search", desc: "Open to remote, hybrid, or on-site software engineering and MERN developer internships." },
      { title: "Full Stack Projects", status: "Available", desc: "Available to design and deploy modern responsive MERN stack systems and custom React UI templates." },
      { title: "Hackathons", status: "Looking for Team", desc: "Keen to collaborate on high-energy software engineering challenges and prototype development." },
      { title: "Collaboration", status: "Active", desc: "Interested in contributing to open source, sharing knowledge, and building engineering tools." }
    ]
  },
  
  socials: {
    email: "makambindu06@gmail.com",
    github: "https://github.com/MakamBindu",
    githubUsername: "MakamBindu",
    linkedin: "https://www.linkedin.com/in/bindu-makam-ab2203288/",
    linkedinUsername: "bindu-makam-ab2203288",
    linkedinLabel: "linkedin.com/in/bindu-makam-ab2203288",
    codechef: "https://www.codechef.com/users/makam_bindu_06",
    codechefUsername: "makam_bindu_06",
    leetcode: "https://leetcode.com/u/Makam_Bindu/",
    leetcodeUsername: "Makam_Bindu",
    hackerrank: "https://www.hackerrank.com/profile/makambindu06",
    hackerrankUsername: "makambindu06",
    resumeUrl: "/resume.pdf",
    resumeDownloadName: "Bindu_Makam_Resume.pdf",
    contactFormEndpoint: "" // Add Formspree or custom API gateway here (e.g. 'https://formspree.io/f/xxxxx')
  },
  
  developerProfiles: [
    {
      name: "GitHub",
      username: "MakamBindu",
      link: "https://github.com/MakamBindu",
      iconName: "Github",
      color: "from-cyber-purple/20 to-cyber-purple/5",
      borderColor: "border-cyber-purple/30",
      textColor: "text-cyber-purple",
      tooltip: "View GitHub Profile",
      status: "LIVE DATA",
      isLive: true,
      stats: [
        { label: "Public Repos", value: "..." },
        { label: "Followers", value: "..." },
        { label: "Contributions", value: "6" }
      ]
    },
    {
      name: "CodeChef",
      username: "makam_bindu_06",
      link: "https://www.codechef.com/users/makam_bindu_06",
      iconName: "CodeChef",
      color: "from-amber-600/20 to-amber-600/5",
      borderColor: "border-amber-600/30",
      textColor: "text-amber-500",
      tooltip: "View CodeChef Profile",
      status: "Profile Connected",
      isLive: false,
      stats: [
        { label: "Status", value: "Learning Journey" },
        { label: "Goal", value: "Competitive Practice" },
        { label: "Progress", value: "Preparing for Contests" }
      ]
    },
    {
      name: "LeetCode",
      username: "Makam_Bindu",
      link: "https://leetcode.com/u/Makam_Bindu/",
      iconName: "LeetCode",
      color: "from-cyber-cyan/20 to-cyber-cyan/5",
      borderColor: "border-cyber-cyan/30",
      textColor: "text-cyber-cyan",
      tooltip: "View LeetCode Profile",
      status: "Learning Journey",
      isLive: false,
      stats: [
        { label: "Focus", value: "Java & DSA" },
        { label: "Goal", value: "Consistent Practice" },
        { label: "Status", value: "Starting Journey" }
      ]
    },
    {
      name: "HackerRank",
      username: "makambindu06",
      link: "https://www.hackerrank.com/profile/makambindu06",
      iconName: "HackerRank",
      color: "from-cyber-green/20 to-cyber-green/5",
      borderColor: "border-cyber-green/30",
      textColor: "text-cyber-green",
      tooltip: "View HackerRank Profile",
      status: "Practice Platform",
      isLive: false,
      stats: [
        { label: "Status", value: "Profile Connected" },
        { label: "Focus", value: "Java & Algorithms" },
        { label: "Role", value: "Student Programmer" }
      ]
    },
    {
      name: "Codeforces",
      username: "Upcoming",
      link: "#",
      iconName: "Codeforces",
      color: "from-blue-600/20 to-blue-600/5",
      borderColor: "border-blue-600/30",
      textColor: "text-blue-400",
      tooltip: "Codeforces Account - Coming Soon",
      status: "Future Focus",
      isLive: false,
      stats: [
        { label: "Status", value: "Upcoming" },
        { label: "Goal", value: "Div 3 Contests" }
      ]
    },
    {
      name: "GeeksforGeeks",
      username: "Upcoming",
      link: "#",
      iconName: "GeeksforGeeks",
      color: "from-green-600/20 to-green-600/5",
      borderColor: "border-green-600/30",
      textColor: "text-green-400",
      tooltip: "GeeksforGeeks Account - Coming Soon",
      status: "Future Focus",
      isLive: false,
      stats: [
        { label: "Status", value: "Upcoming" },
        { label: "Focus", value: "Interview Prep Articles" }
      ]
    },
    {
      name: "Devpost",
      username: "Upcoming",
      link: "#",
      iconName: "Devpost",
      color: "from-cyan-600/20 to-cyan-600/5",
      borderColor: "border-cyan-600/30",
      textColor: "text-cyan-400",
      tooltip: "Devpost Account - Coming Soon",
      status: "Future Focus",
      isLive: false,
      stats: [
        { label: "Status", value: "Upcoming" },
        { label: "Focus", value: "Hackathon Submissions" }
      ]
    }
  ],
  
  education: {
    cgpa: "8.78",
    degree: "Integrated M.Tech in Computer Science & Engineering",
    university: "VIT-AP University",
    collaboration: "In collaboration with Virtusa",
    duration: "Sep 2023 - Oct 2028",
    details: "Five-year integrated masters curriculum focused on full-stack architecture paradigms, data structures, algorithms, databases (DBMS), and software design principles. Active contributor in college hackathons and developer circles.",
    milestones: [
      {
        title: "Intermediate (MPC)",
        school: "Sri Chaitanya Jr Girls College",
        score: "971 / 1000",
        duration: "2021 - 2023",
        desc: "Core MPC curriculum. Graduated with honors score (97.1%)."
      },
      {
        title: "Secondary School (SSC)",
        school: "Sri Shiridi Sai High School",
        score: "GPA: 10 / 10",
        duration: "2020 - 2021",
        desc: "Graduated with perfect score of 600 / 600 in board examinations."
      }
    ]
  },
  
  skills: {
    categories: {
      frontend: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
      backend: ["Node.js", "Express.js", "REST APIs", "WebSocket (Socket.io)"],
      languages: ["Java (Primary)", "JavaScript", "Python (AI Bootcamp)", "C/C++"],
      databases: ["MongoDB", "SQL (Newton School Certified)", "MySQL"],
      tools: ["Git & GitHub", "VS Code", "Postman", "Vite"]
    },
    learningBadges: [
      { name: "Java & DSA", state: "Active Focus", progress: 85 },
      { name: "Python for AI", state: "Learning", progress: 60 },
      { name: "Agentic Systems", state: "Exploring", progress: 45 },
      { name: "System Design", state: "Upcoming Goal", progress: 25 }
    ]
  },
  
  projects: [
    {
      name: "travelmithra",
      title: "TravelMithra",
      subtitle: "Smart Travel Assistance Platform (MERN Stack)",
      desc: "Connects tourists with verified student guides to resolve local navigation & safety gaps. Features role-based routing, live guide matching, Socket.io chat, and Gemini AI planner.",
      lang: "JavaScript",
      langColor: "bg-yellow-500",
      stars: 0,
      forks: 0,
      link: "https://github.com/MakamBindu/travelmithra"
    },
    {
      name: "codealpha_tasks-taskflow-project-management-",
      title: "TaskFlow",
      subtitle: "MERN Project Management System",
      desc: "SaaS-style project workspace with JWT auth, multi-tenancy, interactive drag-and-drop Kanban board, checkable tasks, and activity logging.",
      lang: "JavaScript",
      langColor: "bg-yellow-500",
      stars: 0,
      forks: 0,
      link: "https://github.com/MakamBindu/codealpha_tasks-taskflow-project-management-"
    },
    {
      name: "codealpha_tasks-simple-ecommerce-store-",
      title: "LuxeCart",
      subtitle: "E-Commerce Web Application",
      desc: "Modern storefront with client-side reactive shopping carts, detailed inventory catalogs with sorting filters, checkout workflows, and admin manager panels.",
      lang: "JavaScript",
      langColor: "bg-yellow-500",
      stars: 0,
      forks: 0,
      link: "https://github.com/MakamBindu/codealpha_tasks-simple-ecommerce-store-"
    },
    {
      name: "smart-transit-booking",
      title: "TravelEase",
      subtitle: "Multi-Transport Booking Web Application",
      desc: "Unified train/bus ticket registry scheduler combining transport booking and food delivery, built with TypeScript for type safety.",
      lang: "TypeScript",
      langColor: "bg-blue-600",
      stars: 0,
      forks: 0,
      link: "https://github.com/MakamBindu/smart-transit-booking"
    },
    {
      name: "Studentchatbot",
      title: "Student Chatbot",
      subtitle: "Interactive Education Assistant",
      desc: "Lightweight conversational FAQ widget designed for university portal integration, featuring instant search tags and custom layouts.",
      lang: "HTML",
      langColor: "bg-orange-600",
      stars: 0,
      forks: 0,
      link: "https://github.com/MakamBindu/Studentchatbot"
    }
  ],
  
  certifications: {
    featured: [
      {
        title: "Full Stack Development Internship",
        issuer: "CodeAlpha",
        date: "Feb 2026",
        desc: "Designed and engineered interactive MERN stack applications, including SaaS-style Kanban task boards and e-commerce models."
      },
      {
        title: "Letter of Recommendation (LOR)",
        issuer: "CodeAlpha Engineering",
        date: "Feb 2026",
        desc: "Granted for outstanding problem-solving speed, clean modular structuring of JWT security, and responsive CSS interface layouts."
      },
      {
        title: "SQL Basics Certificate",
        issuer: "Newton School",
        date: "Mar 2025",
        desc: "Certified in relational database queries, JOIN queries, aggregations, schema design, and transactional database integrity."
      },
      {
        title: "MATLAB Onramp Certificate",
        issuer: "MathWorks",
        date: "Sep 2023",
        desc: "Trained in numerical vectors, control statements, matrix plotting, algebraic calculations, and computational modeling."
      }
    ],
    additional: [
      "Python & AI Bootcamp Graduate (DevTown/AWS Community)",
      "Frontend Web Development Workshop (Coursevita)",
      "VIT-AP Web Engineering Seminars"
    ]
  }
};
