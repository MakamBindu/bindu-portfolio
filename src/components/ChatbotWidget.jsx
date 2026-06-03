import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Terminal, Sparkles } from 'lucide-react';

const quickActions = [
  { text: "About Me", query: "/about" },
  { text: "Projects", query: "/projects" },
  { text: "Skills", query: "/skills" },
  { text: "Certificates", query: "/certificates" },
  { text: "Internship", query: "/internship" },
  { text: "Resume", query: "/resume" },
  { text: "Contact", query: "/contact" },
  { text: "Current Goals", query: "/goals" }
];

const defaultSuggestions = [
  "What projects have you built?",
  "Tell me about TravelMithra",
  "What certifications do you have?",
  "What are your future goals?",
  "How can I contact you?"
];

// Helper to get formatted local timestamp [HH:MM:SS]
const getTimestamp = () => {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [bootLines, setBootLines] = useState([]);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [terminalCursor, setTerminalCursor] = useState('▊');

  const messagesEndRef = useRef(null);

  // Blinking terminal cursor interval
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setTerminalCursor(prev => prev === '▊' ? ' ' : '▊');
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Auto-scroll when messages or states change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBooting, isTyping]);

  // Trigger booting when chat window is opened
  useEffect(() => {
    if (isOpen) {
      setIsBooting(true);
      setBootLines([]);
      
      const lines = [
        "Initializing Portfolio Assistant...",
        "Loading Projects Data...",
        "Loading Skills Database...",
        "Loading Verification Credentials...",
        "Ready."
      ];
      
      let timerIds = [];
      lines.forEach((line, index) => {
        const id = setTimeout(() => {
          setBootLines(prev => [...prev, line]);
          if (index === lines.length - 1) {
            setTimeout(() => {
              setIsBooting(false);
            }, 500);
          }
        }, (index + 1) * 220);
        timerIds.push(id);
      });

      return () => {
        timerIds.forEach(clearTimeout);
      };
    }
  }, [isOpen]);

  // Set initial welcome message once booting is done
  useEffect(() => {
    if (isOpen && !isBooting && messages.length === 0) {
      setMessages([
        { 
          id: 1, 
          sender: 'bot', 
          text: "SYSTEM INITIALIZED. Welcome to BIN_BOT v2.0.\nPortfolio Intelligence Assistant.\n\nAsk me anything about Bindu's projects, skills, experience, or goals. Type /help to see command line manual.",
          timestamp: getTimestamp()
        }
      ]);
    }
  }, [isOpen, isBooting, messages]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), sender: 'user', text, timestamp: getTimestamp() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay with processing feedback
    setTimeout(() => {
      const responseText = generateBotResponse(text);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: responseText, timestamp: getTimestamp() }]);
      setIsTyping(false);
    }, 1000);
  };

  const getAboutResponse = () => {
    return `[BINDU MAKAM - PROFILE SUMMARY]
Bindu is a highly motivated 3rd-year Integrated M.Tech CSE student at VIT-AP University (expected graduation: 2028).

[+] Academic Standing: CGPA of 8.78/10
[+] Core Interest: Full-Stack Web Development, Data Structures & Algorithms, Agentic Workflows
[+] Languages: Telugu (Native), English (Fluent), Hindi (Intermediate)

She focuses on building clean, high-performance web systems and is actively training in advanced algorithm design.`;
  };

  const getSkillsResponse = () => {
    return `[TECHNICAL ARSENAL]
Bindu's core skills are divided into the following categories:

• FRONTEND: React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Framer Motion
• BACKEND: Node.js, Express.js, REST APIs, WebSocket (Socket.io)
• PROGRAMMING LANGUAGES: Java (Primary), JavaScript, Python (AI Bootcamp completed), C/C++
• DATABASES: MongoDB, SQL (Newton School Certified), MySQL
• TOOLS: Git & GitHub, VS Code, Postman, Vite`;
  };

  const getProjectsResponse = () => {
    return `[PROJECT DIRECTORY]
Bindu has engineered several responsive full-stack applications:

1. TravelMithra (MERN + Socket.io)
   - Guide discovery matching platform with real-time chat, AI trip planning.
2. TaskFlow (MERN + JWT)
   - Glassmorphic team Kanban workspace with multi-tenancy.
3. LuxeCart (Vanilla HTML/CSS/JS + Node)
   - Custom retail storefront with shopping cart states.
4. TravelEase (TypeScript + MERN)
   - Unified train/bus ticket registry with transit food ordering.
5. Student Chatbot (HTML/CSS/JS)
   - Interactive FAQ widget built for campus portals.

Type "Tell me about TravelMithra" or similar for deep dives!`;
  };

  const getTravelMithraResponse = () => {
    return `[FEATURED PROJECT: TRAVELMITHRA]
• Subtitle: Smart Travel Assistance Platform (MERN Stack)
• Live Status: Ongoing Development
• Description: Connects tourists with verified student guides to resolve local navigation & safety gaps.
• Features:
  - Role-based dashboard routing (Customer, Guide, Admin)
  - Live guide discovery & matching filters
  - Bidirectional real-time chat powered by Socket.io
  - AI-assisted trip itineraries using Gemini API
• Code Repository: github.com/MakamBindu/travelmithra`;
  };

  const getTaskFlowResponse = () => {
    return `[PROJECT: TASKFLOW]
• Subtitle: MERN Project Management System
• Description: SaaS-style workspace management tool built with high-end glassmorphism design.
• Features:
  - Multi-tenant workspace separation using secure JWT
  - Interactive drag-and-drop Kanban task board
  - Checklist item trackers within workspace ticket modals
  - Activity logs & progress charts
• Code Repository: github.com/MakamBindu/codealpha_tasks-taskflow-project-management-`;
  };

  const getLuxeCartResponse = () => {
    return `[PROJECT: LUXECART]
• Subtitle: E-Commerce Web Application
• Description: Modern e-commerce retail store highlighting client-side state synchronization.
• Features:
  - Vanilla JS responsive shopping cart with dynamic price updates
  - Rating, search, and category listing filters
  - Multi-stage checkout form registry
  - Admin catalog inventory manager
• Code Repository: github.com/MakamBindu/codealpha_tasks-simple-ecommerce-store-`;
  };

  const getTravelEaseResponse = () => {
    return `[PROJECT: TRAVELEASE]
• Subtitle: Multi-Transport Booking Web Application
• Description: Integrated travel ticket scheduler combining transport booking and food delivery.
• Features:
  - Bus and train route search with seat selectors
  - Unified boarding meal order system
  - Written in TypeScript for type-safe server queries
• Code Repository: github.com/MakamBindu/smart-transit-booking`;
  };

  const getStudentChatbotResponse = () => {
    return `[PROJECT: STUDENT CHATBOT]
• Subtitle: Interactive Education Assistant
• Description: Lightweight UI widget designed for university portal integration.
• Features:
  - Instant FAQ matching with client-side indexing
  - Quick-reply chips and typing simulation
  - Blending smooth CSS layouts
• Code Repository: github.com/MakamBindu/Studentchatbot`;
  };

  const getCertificationsResponse = () => {
    return `[VERIFIED CREDENTIALS]
Bindu holds verified certifications in programming and databases:

1. Full Stack Development Internship Certificate (CodeAlpha, Feb 2026)
2. Internship Recommendation Letter (CodeAlpha, Feb 2026)
3. SQL Basics Certificate (Newton School, Mar 2025)
4. MATLAB Onramp Certification (MathWorks, Sep 2023)
5. Python & AI Bootcamp Graduate (DevTown/AWS Community, Oct 2023)
6. Frontend Web Development Workshop (Coursevita, Sep 2024)`;
  };

  const getInternshipResponse = () => {
    return `[PROFESSIONAL EXPERIENCE: CODEALPHA]
• Role: Full Stack Development Intern
• Duration: February 2026 (1 Month)
• Deliverables:
  - Created team TaskFlow project management software.
  - Implemented JWT authentication, Kanban layouts, and CRUD APIs.
• Achievements: Received a Letter of Recommendation (L.O.R.) from the engineering lead praising problem-solving speed and modular architecture styling.`;
  };

  const getContactResponse = () => {
    return `[CONTACT REGISTRY]
Feel free to connect directly through the following channels:

• Email: makambindu06@gmail.com
• LinkedIn: linkedin.com/in/bindu-makam-ab2203288
• GitHub: github.com/MakamBindu
• LeetCode: leetcode.com/u/Makam_Bindu/
• HackerRank: hackerrank.com/profile/makambindu06`;
  };

  const getGoalsResponse = () => {
    return `[LEARNING ROADMAP & FUTURE PLANS]

🔥 Current Focus:
- Java & DSA: Practicing trees, graphs, DP, and solving problems on LeetCode.
- Python for AI: Learning data analysis and AI integration models.
- Agentic AI: Researching RAG pipelines, Vector DBs, and LLM orchestration.
- System Design: Learning system architectures.

🎯 Next Goals:
- Strengthen DSA to a placement-ready level.
- Add advanced chat and search options to TravelMithra.
- Expand system design knowledge.
- Experiment with building agentic AI features in MERN stacks.`;
  };

  const getRecruiterResponse = () => {
    return `[WHY HIRE BINDU MAKAM?]
Here is what makes Bindu a strong candidate for engineering teams:

1. Practical Full-Stack Experience: Internship completed at CodeAlpha, building production-grade MERN features.
2. Structured Academic Record: Cumulative CGPA of 8.78 at VIT-AP, demonstrating strong foundations.
3. Problem-Solving Focus: Solved 500+ coding challenges on LeetCode/HackerRank in Java.
4. Modern Technology Competency: High proficiency in React, Node, Express, SQL, and Git workflows.
5. Self-Starter: Proactively learning Python, Generative AI integration, and System Design paradigms.`;
  };

  const getResumeResponse = () => {
    return `[RESUME CREDENTIALS]
Bindu's resume outlines her Integrated M.Tech program, MERN development internships, key projects (TravelMithra, TaskFlow), and certifications (SQL, MATLAB, AWS Partner Bootcamps).

[+] To download or view her full Resume, please scroll to the "Recruiter Quick View" or "Contact" section on this page where a direct download button is available. Or email her at makambindu06@gmail.com for the latest copy!`;
  };

  const generateBotResponse = (input) => {
    const cleanInput = input.trim().toLowerCase();

    // Check if input is a slash command
    if (cleanInput.startsWith('/')) {
      const command = cleanInput.split(' ')[0];
      switch (command) {
        case '/help':
          return `[SYSTEM COMMAND REGISTRY]
Available portfolio console commands:
• \`/about\`        - Read Bindu's professional intro
• \`/projects\`     - Inspect developed applications
• \`/skills\`       - View full technical stack
• \`/certificates\` - List verified certifications
• \`/resume\`       - View/Download resume credentials
• \`/goals\`        - Current goals & future roadmap
• \`/contact\`      - Direct channels to reach Bindu
• \`/help\`         - Display this manual`;

        case '/about':
          return getAboutResponse();
        case '/projects':
          return getProjectsResponse();
        case '/skills':
          return getSkillsResponse();
        case '/certificates':
        case '/certifications':
          return getCertificationsResponse();
        case '/resume':
          return getResumeResponse();
        case '/contact':
          return getContactResponse();
        case '/goals':
          return getGoalsResponse();
        default:
          return `Unknown command "${command}". Type \`/help\` for a list of valid commands.`;
      }
    }

    // Fuzzy matching & keyword intent detection
    
    // 1. HELP / MANUAL INTENT
    if (cleanInput === 'help' || cleanInput.includes('command') || cleanInput.includes('menu') || cleanInput.includes('manual')) {
      return `[HELP MENU]
You can ask me questions in natural language, or use command shortcuts:
• \`/about\` (or type 'Who is Bindu?')
• \`/projects\` (or type 'Tell me about projects')
• \`/skills\` (or type 'What is your tech stack?')
• \`/certificates\` (or type 'Show certifications')
• \`/goals\` (or type 'What are your future plans?')
• \`/contact\` (or type 'How can I contact you?')
• \`/resume\` (or type 'Show resume')`;
    }

    // 2. ABOUT BINDU INTENT
    if (
      cleanInput.includes('who is') || 
      cleanInput.includes('who are you') || 
      cleanInput.includes('introduce') || 
      cleanInput.includes('about bindu') || 
      cleanInput.includes('background') || 
      cleanInput.includes('bio') || 
      cleanInput.includes('profile')
    ) {
      return getAboutResponse();
    }

    // 3. SKILLS INTENT
    if (
      cleanInput.includes('skills') || 
      cleanInput.includes('technologies') || 
      cleanInput.includes('tech stack') || 
      cleanInput.includes('what do you know') || 
      cleanInput.includes('languages') || 
      cleanInput.includes('databases') || 
      cleanInput.includes('frameworks') || 
      cleanInput.includes('tools')
    ) {
      return getSkillsResponse();
    }

    // 4. PROJECTS INTENT
    // Check specific projects first
    if (cleanInput.includes('travelmithra') || cleanInput.includes('travel app') || cleanInput.includes('guide')) {
      return getTravelMithraResponse();
    }
    if (cleanInput.includes('taskflow') || cleanInput.includes('task manager') || cleanInput.includes('kanban')) {
      return getTaskFlowResponse();
    }
    if (cleanInput.includes('luxecart') || cleanInput.includes('lukecart') || cleanInput.includes('ecommerce') || cleanInput.includes('shopping')) {
      return getLuxeCartResponse();
    }
    if (cleanInput.includes('travelease') || cleanInput.includes('transit') || cleanInput.includes('booking')) {
      return getTravelEaseResponse();
    }
    if (cleanInput.includes('student chatbot') || cleanInput.includes('widget') || cleanInput.includes('faq bot')) {
      return getStudentChatbotResponse();
    }
    if (cleanInput.includes('projects') || cleanInput.includes('creations') || cleanInput.includes('built')) {
      return getProjectsResponse();
    }

    // 5. CERTIFICATIONS INTENT
    if (cleanInput.includes('sql')) {
      return `[NEWTON SCHOOL VERIFIED SQL BASICS]
• Title: SQL Basics Certificate
• Issuer: Newton School
• Date: March 2025
• Context: Practiced relational database design, complex JOIN operations, aggregations, and subqueries.
• Status: Verified Archive`;
    }
    if (cleanInput.includes('matlab')) {
      return `[MATHWORKS MATLAB ONRAMP]
• Title: MATLAB Onramp Certificate
• Issuer: MathWorks
• Date: September 2023
• Context: Completed official MathWorks training covering data vectors, programming controls, plotting, and algebraic operations.
• Status: Verified Archive`;
    }
    if (
      cleanInput.includes('certificates') || 
      cleanInput.includes('certifications') || 
      cleanInput.includes('achievements') || 
      cleanInput.includes('credentials')
    ) {
      return getCertificationsResponse();
    }

    // 6. INTERNSHIP INTENT
    if (
      cleanInput.includes('internship') || 
      cleanInput.includes('experience') || 
      cleanInput.includes('codealpha') || 
      cleanInput.includes('work') ||
      cleanInput.includes('job')
    ) {
      return getInternshipResponse();
    }

    // 7. CONTACT INTENT
    if (
      cleanInput.includes('contact') || 
      cleanInput.includes('email') || 
      cleanInput.includes('linkedin') || 
      cleanInput.includes('github') || 
      cleanInput.includes('connect')
    ) {
      return getContactResponse();
    }

    // 8. FUTURE PLANS INTENT
    if (
      cleanInput.includes('future plans') || 
      cleanInput.includes('goals') || 
      cleanInput.includes('roadmap') || 
      cleanInput.includes('next steps') || 
      cleanInput.includes('what are you learning') || 
      cleanInput.includes('learning')
    ) {
      return getGoalsResponse();
    }

    // 9. RECRUITER QUESTIONS INTENT
    if (
      cleanInput.includes('why should we hire you') || 
      cleanInput.includes('strengths') || 
      cleanInput.includes('what makes you different') || 
      cleanInput.includes('hire you') ||
      cleanInput.includes('recruit')
    ) {
      return getRecruiterResponse();
    }

    // 10. RESUME INTENT
    if (cleanInput.includes('resume') || cleanInput.includes('cv')) {
      return getResumeResponse();
    }

    // 11. GREETINGS INTENT
    if (cleanInput.includes('hello') || cleanInput.includes('hi') || cleanInput.includes('hey') || cleanInput.includes('greetings')) {
      return `Greeting accepted, user. I am BIN_BOT v2.0, online and ready. 
How can I assist you? You can ask about Bindu's projects, experience, skills, or try typing \`/help\`.`;
    }

    // FALLBACK (No matching keyword, but friendly and helpful)
    return `I've searched our database index for "${input}" but couldn't locate a precise record.

I can provide comprehensive details on:
• Bindu's full-stack projects (TravelMithra, TaskFlow, LuxeCart)
• Her internship experience at CodeAlpha
• Her current focus (Java & DSA, Python for AI, Agentic AI)
• Verified certifications (SQL, MATLAB, Py & AI)
• Or direct contact details.

What would you like to inspect? (Try \`/help\` or use the quick buttons below.)`;
  };

  const getBotMessageStyle = (text) => {
    if (text.includes('[TECHNICAL ARSENAL]')) {
      return 'bg-cyber-cyan/10 text-gray-200 border border-cyber-cyan/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]';
    }
    if (text.includes('[PROJECT DIRECTORY]') || text.includes('[FEATURED PROJECT')) {
      return 'bg-cyber-purple/10 text-gray-200 border border-cyber-purple/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]';
    }
    if (text.includes('[CONTACT REGISTRY]')) {
      return 'bg-cyber-pink/10 text-gray-200 border border-cyber-pink/30 shadow-[0_0_15px_rgba(236,72,153,0.1)]';
    }
    return 'bg-cyber-purple/10 text-gray-200 border border-cyber-purple/20 shadow-[0_0_10px_rgba(168,85,247,0.05)]';
  };

  return (
    <>
      {/* Trigger Button */}
      <div className="fixed bottom-24 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-cyber-purple to-cyber-cyan border border-cyber-purple/50 shadow-[0_0_20px_rgba(192,132,252,0.5)] cursor-pointer text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyber-cyan"></span>
          </span>
        </motion.button>
      </div>

      {/* Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.85 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-[96px] right-6 w-[360px] md:w-[400px] h-[500px] rounded-2xl glassmorphism border border-cyber-purple/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-40 flex flex-col overflow-hidden"
          >
            {/* Window Header */}
            <div className="bg-cyber-dark/80 px-4 py-3 border-b border-cyber-purple/20 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-mono font-bold tracking-wider text-cyber-purple flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
                  BIN_BOT v2.0
                  <span className="text-[9px] text-cyber-cyan font-normal bg-cyber-cyan/10 px-1.5 py-0.5 rounded border border-cyber-cyan/20">CLI</span>
                </span>
                <span className="text-[8px] font-mono text-gray-500 mt-0.5">Portfolio Intelligence Assistant</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Terminal Scanline Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]" />

            {/* Booting Loader or Main History Frame */}
            {isBooting ? (
              <div className="flex-1 overflow-y-auto p-6 font-mono text-xs text-cyber-cyan space-y-3 bg-[#03060d]/90">
                <div className="flex items-center gap-2 text-cyber-purple border-b border-cyber-purple/20 pb-2 mb-2">
                  <Terminal className="w-4 h-4 animate-pulse" />
                  <span>INITIALIZING BOOT SEQUENCE...</span>
                </div>
                {bootLines.map((line, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-cyber-purple font-bold font-mono">[OK]</span>
                    <span>{line}</span>
                    {idx === bootLines.length - 1 && idx < 4 && (
                      <span className="animate-pulse text-cyber-cyan font-bold">{terminalCursor}</span>
                    )}
                  </div>
                ))}
                {bootLines.length === 5 && (
                  <div className="pt-4 text-cyber-green font-bold flex items-center gap-1.5 animate-pulse">
                    <span>➔ TERMINAL SESSION READY.</span>
                  </div>
                )}
              </div>
            ) : (
              /* Chat History */
              <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs scrollbar-thin">
                {messages.map((msg, idx) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <span className={`text-[9px] mb-1 opacity-60 ${msg.sender === 'user' ? 'text-cyber-cyan' : 'text-cyber-purple'}`}>
                      [{msg.timestamp}] {msg.sender === 'user' ? 'GUEST@USER:~$ ' : 'BIN_BOT:~$ '}
                    </span>
                    <div 
                      className={`max-w-[88%] rounded-lg p-3 whitespace-pre-wrap leading-relaxed transition-all ${
                        msg.sender === 'user' 
                          ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30 shadow-[0_0_10px_rgba(34,211,238,0.1)]' 
                          : getBotMessageStyle(msg.text)
                      }`}
                    >
                      {msg.text}

                      {/* Clickable suggested questions block inside/beneath the last bot response */}
                      {msg.sender === 'bot' && idx === messages.length - 1 && (
                        <div className="mt-4 pt-3 border-t border-white/5 space-y-2">
                          <span className="text-[9px] text-gray-500 font-mono block tracking-wider">// YOU MAY ALSO ASK:</span>
                          <div className="flex flex-col gap-1.5 items-start">
                            {defaultSuggestions.map((suggestion, sIdx) => (
                              <button
                                key={sIdx}
                                onClick={() => handleSendMessage(suggestion)}
                                className="text-[10px] text-cyber-cyan hover:text-white transition-colors cursor-pointer hover:underline text-left flex items-center gap-1 font-mono"
                              >
                                <span className="text-cyber-purple font-bold">➔</span> {suggestion}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {/* Typing Animation */}
                {isTyping && (
                  <div className="flex flex-col items-start">
                    <span className="text-[9px] mb-1 opacity-60 text-cyber-purple">
                      [{getTimestamp()}] BIN_BOT:~$ 
                    </span>
                    <div className="bg-cyber-purple/10 text-cyber-cyan border border-cyber-purple/20 rounded-lg px-3 py-2.5 flex gap-1 items-center">
                      <span className="typing-dot w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="typing-dot w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="typing-dot w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      <span className="ml-1 text-[10px] text-gray-400 font-mono">Analyzing query{terminalCursor}</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Quick Option Prompts */}
            <div className="p-3 border-t border-cyber-purple/15 bg-black/20 flex flex-wrap gap-1.5 justify-start max-h-24 overflow-y-auto">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(action.query)}
                  className="text-[10px] font-mono bg-cyber-dark/60 hover:bg-cyber-purple/20 text-gray-300 hover:text-white px-2 py-1 rounded border border-cyber-purple/25 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-2.5 h-2.5 text-cyber-cyan" />
                  {action.text}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 bg-cyber-dark/95 border-t border-cyber-purple/20 flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Query system database or type command..."
                className="flex-1 bg-black/40 border border-cyber-purple/30 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className={`flex items-center justify-center w-8 h-8 rounded-lg bg-cyber-purple/20 text-cyber-cyan border border-cyber-purple/40 hover:bg-cyber-purple/40 active:scale-95 transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none`}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
