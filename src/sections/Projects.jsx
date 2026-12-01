import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Code2, Globe, Info, BookOpen, Layers } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectsList = [
  {
    id: 1,
    title: "TravelMithra",
    subtitle: "Smart Travel Assistance Platform",
    image: "/travelmithra.png",
    github: "https://github.com/MakamBindu/travelmithra",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    isOngoing: true,
    problemStatement: "Traditional tourism platforms lack personalized, safe, and cost-effective local coordination. Travelers face language barriers, exaggerated pricing, and safety concerns when exploring new regions.",
    architecture: "MERN Three-Tier Architecture: React client connecting to an Express/Node.js API gateway, backed by MongoDB Atlas collections and Socket.io server clusters for full-duplex communication channels.",
    flowmap: ["React Client", "Express API Gateway", "Socket.io Server", "MongoDB Atlas"],
    shortDesc: "A MERN stack platform linking travelers with trusted student guides, featuring booking registries and real-time chat feeds.",
    longDesc: "TravelMithra is a smart travel assistance platform addressing tourism issues by linking visitors with trusted local student guides. It supports role-based authentication and separate dashboards for Customer, Guide, and Admin, and features guide booking, real-time chat, AI trip planning, and booking management.",
    features: [
      "Role-based authentication & dashboard routing (Customer, Guide, Admin)",
      "Guide booking workflow with secure log registries",
      "Real-time bidirectional chat using Socket.io server instances",
      "Interactive local guide discovery filters and matching logic",
      "Responsive state synchronizations for guide availability status"
    ],
    whyIbuiltThis: "I built this to address local navigation, transit coordination, and safety gaps faced by students and families visiting VIT-AP University. Seeing how newcomers struggle to find verified local guides, I wanted to create a secure, role-based platform that facilitates direct student-to-tourist coordination.",
    challengesFaced: "Managing parallel Socket.io channels for guide matching, configuring distinct middleware security filters for multiple dashboard roles (Customer, Guide, Admin), and integrating interactive travel plan structures without heavy network delays.",
    keyLearnings: "Mastered full-stack WebSocket architecture, database schema validations, custom token validations via JWT cookies, and scalable React routing setups.",
    futureEnhancements: "Adding automatic route-optimization algorithms, vector-based guide matching metrics, and SMS notification dispatch channels."
  },
  {
    id: 2,
    title: "TaskFlow",
    subtitle: "MERN Project Management System",
    image: "/taskflow.png",
    github: "https://github.com/MakamBindu/codealpha_tasks-taskflow-project-management-",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
    problemStatement: "Teams struggle to coordinate project schedules across disjointed channels, leading to missed deadlines and untracked individual task assignments.",
    architecture: "SaaS-style Model-View-Controller setup: Frontend state managers connect to secure JWT authorization endpoints, loading workspace data from relational-style MongoDB document structures.",
    flowmap: ["React Frontend", "JWT Middleware", "Express Router", "MongoDB Collections"],
    shortDesc: "A team task organizer featuring workspace multi-tenancy, custom Kanban boards, and sub-task checklists.",
    longDesc: "TaskFlow is a production-ready team organization tool built on the MERN stack. Designed with a luxury dark mode glassmorphism interface, it supports workspace-based multi-tenancy, JWT authentication, project and task CRUD, drag-and-drop Kanban workspace, and sub-task checklists.",
    features: [
      "Workspace-based multi-tenancy with JWT encryption",
      "Drag-and-drop Kanban visual board interface",
      "Granular checklist trackers inside each ticket modal",
      "Workspace invite authorization controls and roles management",
      "Real-time activity logs feed and completion charts"
    ],
    whyIbuiltThis: "I wanted to understand how professional project collaboration tools manage workspace separation and live state updates. TaskFlow was built to emulate a fully functional Kanban workspace with clean board dynamics.",
    challengesFaced: "Developing custom HTML5 drag-and-drop components that trigger immediate, non-blocking DB updates to task coordinates, and validating team access tokens across private endpoints.",
    keyLearnings: "Acquired deep experience with compound MongoDB updates, custom React UI event handlers, clean UI transition states, and secure token validation logic.",
    futureEnhancements: "Adding real-time email alerts, collaborative document whiteboards, and visual timeline Gantt charts."
  },
  {
    id: 3,
    title: "LuxeCart",
    subtitle: "E-Commerce Web Application",
    image: "/lukecart.png",
    github: "https://github.com/MakamBindu/codealpha_tasks-simple-ecommerce-store-",
    tags: ["HTML5", "CSS3", "JavaScript", "Python", "Node.js"],
    problemStatement: "Generic storefronts lack robust client-side state synchronization, leading to broken cart flows and complex admin workflows.",
    architecture: "Modular Client-Server: Vanilla HTML/JS frontend using localized reactive sessions linked to back-end product catalog directories and SQL-configured inventories.",
    flowmap: ["HTML5/CSS3 UI", "Vanilla JS Actions", "Local Storage State", "Product API Gateway"],
    shortDesc: "A digital shop supporting catalogs, detailed product views, cart modifications, and checkout states.",
    longDesc: "LuxeCart is an e-commerce platform built to support full-stack retail flows. It features user authentication, role-based admin access, product listing with search and sorting, cart management, shipping detail inputs, and order processing, designed with a modular structure.",
    features: [
      "Secure user registration and session management",
      "Dynamic catalog filters, keyword search, and rating filters",
      "Synchronized shopping cart supporting quantity adjustments",
      "Multi-stage checkout flow with shipping details registry",
      "Admin inventory management panel for catalog updates"
    ],
    whyIbuiltThis: "Built during my foundational training to master vanilla web technologies. It stands as a testament to building responsive frontend flows and managing active shopping states without using library abstractions.",
    challengesFaced: "Structuring state communications without a framework to ensure changes in product views updated the main cart widget instantly, and managing product filters on the client side.",
    keyLearnings: "Mastered vanilla JavaScript state patterns, component-to-component messaging, localized data caching, and optimized media rendering.",
    futureEnhancements: "Converting the frontend to React.js components, integrating Stripe payment gateway API, and styling animated transition overlays."
  },
  {
    id: 4,
    title: "TravelEase",
    subtitle: "Multi-Transport Booking Web Application",
    image: "/travelease.png",
    github: "https://github.com/MakamBindu/smart-transit-booking",
    tags: ["TypeScript", "React", "Node.js", "Express.js", "MongoDB"],
    problemStatement: "Commuters have to navigate separate platforms to book bus and train tickets, while also ordering meals for their travel stations.",
    architecture: "Type-Safe MERN Stack: TypeScript interfaces define strict data contracts across React hooks and backend Express schemas, communicating with MongoDB.",
    flowmap: ["TypeScript Client", "Type Controllers", "API Routings", "MongoDB Database"],
    shortDesc: "A unified ticket registry combining train/bus bookings with in-transit food order delivery.",
    longDesc: "TravelEase is a multi-transport booking web application that allows users to book bus and train tickets and order food during their journey through a single platform. It features route search, seat selection, and food pre-ordering.",
    features: [
      "Multi-transport route search and seat selection",
      "Unified bus/train ticket booking system",
      "In-transit food ordering from onboarding stations",
      "Interactive user dashboard for ticket management",
      "TypeScript configuration for type-safe full-stack API integration"
    ],
    whyIbuiltThis: "I wanted to apply TypeScript typing constraints to full-stack projects to reduce runtime bugs. TravelEase addresses a real commuter inconvenience by wrapping transit and hospitality into a single flow.",
    challengesFaced: "Normalizing disjointed data structures for bus schedules, rail itineraries, and food menus into a unified transaction model, and enforcing strict type guards.",
    keyLearnings: "Deepened knowledge of TypeScript, relational schema designs inside MongoDB, and asynchronous API coordination.",
    futureEnhancements: "Adding a barcode tickets verification reader, real-time train tracking APIs, and station notifications."
  },
  {
    id: 5,
    title: "Student Chatbot",
    subtitle: "Interactive Education Assistant",
    image: "/studentchatbot.png",
    github: "https://github.com/MakamBindu/Studentchatbot",
    tags: ["HTML5", "CSS3", "JavaScript", "Chatbot UI"],
    problemStatement: "University portal users struggle to find quick answers regarding academic schedules, syllabus resources, and campus directions.",
    architecture: "Responsive Client Widget: Built on clean CSS layouts and localized event triggers that feed queries into a fast, client-side indexing index.",
    flowmap: ["Widget Interface", "Local DOM Triggers", "Search Index Engine", "Portal Shell"],
    shortDesc: "A lightweight conversational UI widget featuring suggestion tags and auto-scroll actions.",
    longDesc: "Student Chatbot is an interactive AI widget built for student portals. It features a responsive UI with message history, quick replies, and integrations for campus navigation, course info, and FAQ lookups.",
    features: [
      "Interactive and lightweight chatbot UI",
      "Quick-reply tags and suggestion chips",
      "Auto-scroll and message typing indicators",
      "Client-side FAQ classification and search integration",
      "Clean CSS layout compatible with any school portal"
    ],
    whyIbuiltThis: "Designed as an on-campus widget prototype to assist new students in finding classrooms, labs, and office contacts directly without searching through complex portals.",
    challengesFaced: "Formulating a rapid search and keyword match dictionary classifier that executes dynamically in-browser without network latency, and adjusting widgets to adapt to varying container overlays.",
    keyLearnings: "Gained deeper knowledge of micro-animation frame updates, DOM elements layout accessibility, and client-side index lookup caching.",
    futureEnhancements: "Adding vector search fallback APIs, multi-lingual translations assistance, and speech-to-text input commands."
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // overview, architecture, details

  const openModal = (proj) => {
    setSelectedProject(proj);
    setActiveTab('overview');
  };

  // TravelMithra is featured first
  const featuredProject = projectsList[0];
  const gridProjects = projectsList.slice(1);

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute right-1/4 bottom-1/3 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-cyan mb-2">04 / CREATIONS</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          FEATURED <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">PROJECTS</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* 1. Featured Project Card (TravelMithra) */}
      <div className="mb-12">
        <h3 className="text-xs font-mono tracking-widest text-cyber-purple mb-4 uppercase font-bold flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-cyber-purple animate-pulse" />
          Featured Project
        </h3>
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ 
            y: -5, 
            borderColor: "rgba(34, 211, 238, 0.45)",
            boxShadow: "0 20px 40px rgba(34, 211, 238, 0.12)"
          }}
          className="glassmorphism rounded-3xl overflow-hidden border border-cyber-cyan/30 grid grid-cols-1 lg:grid-cols-12 transition-all relative group"
        >
          {/* Card Left: Image preview */}
          <div className="lg:col-span-5 relative aspect-video lg:aspect-auto min-h-[250px] overflow-hidden border-r border-white/5 bg-black/40">
            <img 
              src={featuredProject.image} 
              alt={featuredProject.title}
              className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent lg:hidden" />
            
            {/* Ongoing Badge */}
            <div className="absolute top-4 left-4 px-3 py-1 bg-cyber-pink border border-cyber-pink/40 text-[9px] font-mono text-white rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(236,72,153,0.4)] animate-pulse">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
              ONGOING DEVELOPMENT
            </div>
          </div>

          {/* Card Right: Context summary */}
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {featuredProject.tags.map((tag, idx) => (
                  <span key={idx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan">
                    {tag}
                  </span>
                ))}
              </div>

              <h4 className="text-2xl md:text-3xl font-black text-white group-hover:text-cyber-cyan transition-colors font-sans">
                {featuredProject.title}
              </h4>
              <p className="text-xs font-mono text-cyber-purple mb-4">{featuredProject.subtitle}</p>

              {/* Problem statement teaser */}
              <div className="mb-4 text-xs font-light text-gray-400 bg-white/5 border border-white/5 p-4 rounded-xl">
                <p className="font-mono text-cyber-cyan mb-1 text-[9px] uppercase tracking-wider">Problem Statement:</p>
                {featuredProject.problemStatement}
              </div>

              {/* Architecture Teaser */}
              <div className="text-xs font-light text-gray-400 bg-white/5 border border-white/5 p-4 rounded-xl">
                <p className="font-mono text-cyber-purple mb-1 text-[9px] uppercase tracking-wider">Architecture Overview:</p>
                {featuredProject.architecture}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/5">
              <button
                onClick={() => openModal(featuredProject)}
                className="px-5 py-2.5 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/30 text-cyber-cyan hover:text-white rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" />
                Case Study Details
              </button>
              
              <a
                href={featuredProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub Code
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. Projects Grid (Remaining Projects: TaskFlow, LuxeCart, etc.) */}
      <h3 className="text-xs font-mono tracking-widest text-cyber-cyan mb-6 uppercase font-bold flex items-center gap-1.5 mt-12">
        <Code2 className="w-4 h-4 text-cyber-cyan" />
        Additional Projects
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gridProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            whileHover={{ 
              y: -10,
              borderColor: "rgba(192, 132, 252, 0.35)",
              boxShadow: "0 20px 40px rgba(192, 132, 252, 0.12)"
            }}
            className="glassmorphism rounded-2xl overflow-hidden border border-white/5 flex flex-col h-full group transition-all duration-300"
          >
            {/* Image */}
            <div className="relative aspect-video overflow-hidden border-b border-white/5 bg-black/40">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark to-transparent opacity-70" />
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.tags.slice(0, 3).map((tag, tIdx) => (
                    <span 
                      key={tIdx}
                      className="text-[8px] font-mono text-cyber-cyan bg-cyber-cyan/10 px-1.5 py-0.5 rounded border border-cyber-cyan/20"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-[8px] font-mono text-cyber-purple bg-cyber-purple/10 px-1.5 py-0.5 rounded border border-cyber-purple/20">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-white group-hover:text-cyber-cyan transition-colors font-sans leading-tight">
                  {project.title}
                </h4>
                <p className="text-[10px] font-mono text-cyber-purple mt-0.5">{project.subtitle}</p>

                <p className="text-xs text-gray-400 font-light leading-relaxed mt-3">
                  {project.shortDesc}
                </p>
              </div>

              <button
                onClick={() => openModal(project)}
                className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-purple/30 text-[11px] font-mono text-gray-300 hover:text-cyber-purple hover:bg-cyber-purple/5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" />
                Inspect Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#060a16] border border-white/10 rounded-2xl w-full max-w-3xl h-[85vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.15)]"
            >
              {/* Modal Header Cover */}
              <div className="relative aspect-video max-h-[200px] w-full overflow-hidden flex-shrink-0 bg-black/60">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a16] via-[#060a16]/40 to-transparent" />
                
                {/* Title overlay */}
                <div className="absolute bottom-4 left-6">
                  <h3 className="text-xl sm:text-2xl font-black text-white font-sans flex items-center gap-2">
                    {selectedProject.title}
                    {selectedProject.isOngoing && (
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyber-pink text-white animate-pulse">ONGOING</span>
                    )}
                  </h3>
                  <p className="text-xs font-mono text-cyber-cyan">{selectedProject.subtitle}</p>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 hover:bg-cyber-pink/20 hover:border-cyber-pink/40 text-white flex items-center justify-center border border-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Tabs inside Modal */}
              <div className="flex bg-black/40 border-b border-white/5 font-mono text-xs text-gray-400">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
                    activeTab === 'overview' 
                      ? 'border-cyber-cyan text-cyber-cyan bg-white/5' 
                      : 'border-transparent hover:text-white'
                  }`}
                >
                  Overview & Specs
                </button>
                <button
                  onClick={() => setActiveTab('architecture')}
                  className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
                    activeTab === 'architecture' 
                      ? 'border-cyber-purple text-cyber-purple bg-white/5' 
                      : 'border-transparent hover:text-white'
                  }`}
                >
                  Architecture & Features
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${
                    activeTab === 'details' 
                      ? 'border-cyber-pink text-cyber-pink bg-white/5' 
                      : 'border-transparent hover:text-white'
                  }`}
                >
                  Challenges & Learnings
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-thin">
                
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Problem Statement */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-cyan flex items-center gap-1.5 font-bold">
                        <Info className="w-3.5 h-3.5" />
                        Problem Statement
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                        {selectedProject.problemStatement}
                      </p>
                    </div>

                    {/* Why I Built This */}
                    {selectedProject.whyIbuiltThis && (
                      <div className="p-5 rounded-2xl bg-cyber-purple/10 border border-cyber-purple/20 space-y-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-purple flex items-center gap-1.5 font-bold">
                          <Sparkles className="w-3.5 h-3.5 text-cyber-pink" />
                          Why I Built This (Case Story)
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed font-sans">
                          {selectedProject.whyIbuiltThis}
                        </p>
                      </div>
                    )}

                    {/* Short Description */}
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold">Summary</h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                        {selectedProject.longDesc}
                      </p>
                    </div>

                    {/* Tech Stack List */}
                    <div className="space-y-2.5">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, idx) => (
                          <span key={idx} className="text-xs font-mono px-3 py-1 rounded-xl bg-cyber-purple/15 border border-cyber-purple/30 text-cyber-purple font-semibold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-6">
                    {/* Visual flow chart diagram */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-cyan flex items-center gap-1.5 font-bold">
                        <Layers className="w-3.5 h-3.5" />
                        System Architecture Flowchart
                      </h4>
                      <div className="flex flex-wrap items-center justify-center gap-2 py-3 bg-[#03060d] rounded-xl border border-white/5">
                        {selectedProject.flowmap.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2">
                            <span className="px-3 py-1.5 rounded-lg bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple font-mono text-[10px] font-semibold tracking-wide">
                              {step}
                            </span>
                            {sIdx < selectedProject.flowmap.length - 1 && (
                              <span className="text-cyber-cyan text-xs font-bold animate-pulse">➔</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Architecture Details */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-purple font-bold">
                        Technical Setup
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed font-mono">
                        {selectedProject.architecture}
                      </p>
                    </div>

                    {/* Features list */}
                    {selectedProject.features && (
                      <div className="space-y-3">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold">Core Features</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {selectedProject.features.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                              <span className="text-cyber-cyan font-bold font-mono mt-0.5">✓</span>
                              <span className="font-sans font-light leading-relaxed">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'details' && (
                  <div className="space-y-6">
                    {/* Challenges faced */}
                    <div className="p-5 rounded-2xl bg-cyber-pink/5 border border-cyber-pink/20 space-y-2">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-pink flex items-center gap-1.5 font-bold">
                        <X className="w-3.5 h-3.5" />
                        Key Engineering Challenges
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed font-sans">
                        {selectedProject.challengesFaced}
                      </p>
                    </div>

                    {/* Learnings */}
                    <div className="p-5 rounded-2xl bg-cyber-green/5 border border-cyber-green/20 space-y-2">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-green flex items-center gap-1.5 font-bold">
                        <BookOpen className="w-3.5 h-3.5" />
                        Takeaways & Learnings
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed font-sans">
                        {selectedProject.keyLearnings}
                      </p>
                    </div>

                    {/* Future Enhancements */}
                    <div className="p-5 rounded-2xl bg-cyber-cyan/5 border border-cyber-cyan/20 space-y-2">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-cyber-cyan flex items-center gap-1.5 font-bold">
                        <Code2 className="w-3.5 h-3.5" />
                        Future Enhancements & Scalability
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed font-sans">
                        {selectedProject.futureEnhancements}
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Modal Footer Controls */}
              <div className="p-4 bg-black/40 border-t border-white/5 flex items-center gap-3 flex-shrink-0">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-cyber-purple/20 hover:border-cyber-purple/40 transition-all flex items-center justify-center gap-2 text-xs font-mono cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub Repository
                </a>
                
                {selectedProject.live && selectedProject.live !== '#' && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-cyan text-white font-medium hover:shadow-[0_0_20px_rgba(192,132,252,0.4)] transition-all flex items-center justify-center gap-2 text-xs font-mono cursor-pointer"
                  >
                    <Globe className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
