import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Search, 
  X, 
  Download, 
  ExternalLink, 
  Command, 
  Check, 
  FolderGit2, 
  Award, 
  GraduationCap, 
  Sparkles,
  Sliders
} from 'lucide-react';
import BackgroundEffect from './components/BackgroundEffect';
import FloatingDock from './components/FloatingDock';
import ChatbotWidget from './components/ChatbotWidget';
import Hero from './sections/Hero';
import About from './sections/About';
import RecruiterQuickView from './sections/RecruiterQuickView';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Stats from './sections/Stats';
import DeveloperProfiles from './sections/DeveloperProfiles';
import GithubActivity from './sections/GithubActivity';
import Contact from './sections/Contact';
import { portfolioConfig } from './config/portfolioConfig';

// Cursor follower glow effect component
function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!visible) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden hidden md:block"
      style={{ mixBlendMode: 'screen' }}
    >
      <div 
        className="w-[250px] h-[250px] rounded-full bg-cyber-purple/5 border border-cyber-purple/5 blur-[50px] absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-75"
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
        }}
      />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingLines, setLoadingLines] = useState([]);
  const [pathname, setPathname] = useState(window.location.pathname);
  
  // Premium custom states
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [showPalette, setShowPalette] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [paletteIndex, setPaletteIndex] = useState(0);

  const paletteInputRef = useRef(null);

  // Sync pathname and handle custom router popping/pushing
  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    
    const originalPushState = window.history.pushState;
    window.history.pushState = function(...args) {
      originalPushState.apply(window.history, args);
      handleLocationChange();
    };
    
    const originalReplaceState = window.history.replaceState;
    window.history.replaceState = function(...args) {
      originalReplaceState.apply(window.history, args);
      handleLocationChange();
    };

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, []);

  // Dynamic Tab Title update based on section visibility
  useEffect(() => {
    if (loading || (pathname !== '/' && pathname !== '' && pathname !== '/index.html')) return;

    const sections = [
      { id: 'home', title: 'Home' },
      { id: 'about', title: 'About' },
      { id: 'recruiter-quick-view', title: 'Evaluation' },
      { id: 'skills', title: 'Skills' },
      { id: 'projects', title: 'Projects' },
      { id: 'experience', title: 'Timeline' },
      { id: 'certifications', title: 'Certificates' },
      { id: 'developer-profiles', title: 'Profiles' },
      { id: 'github-activity', title: 'Telemetry' },
      { id: 'contact', title: 'Contact' }
    ];

    let observer;
    const timer = setTimeout(() => {
      const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0
      };

      const observerCallback = (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const config = sections.find(s => s.id === entry.target.id);
            if (config) {
              document.title = `${config.title} | ${portfolioConfig.personalInfo.name}`;
            }
          }
        });
      };

      observer = new IntersectionObserver(observerCallback, observerOptions);

      sections.forEach(s => {
        const el = document.getElementById(s.id);
        if (el) observer.observe(el);
      });
    }, 600);

    return () => {
      clearTimeout(timer);
      if (observer) {
        sections.forEach(s => {
          const el = document.getElementById(s.id);
          if (el) observer.unobserve(el);
        });
      }
    };
  }, [loading, pathname]);

  // Fast preloader with session skip
  useEffect(() => {
    if (pathname !== '/' && pathname !== '' && pathname !== '/index.html') {
      setLoading(false);
      return;
    }

    if (sessionStorage.getItem('portfolio_preloaded') === 'true') {
      setLoading(false);
      return;
    }

    const lines = [
      "SYSTEM_BOOT: INITIALIZING CYBER SHIELD...",
      "LOAD_MODULE: PRE-RENDERING CORE ARSENAL...",
      "UPLINK: SECURING VERIFIED CREDENTIAL HUB...",
      "SYSTEM_ONLINE: PORTFOLIO READY // COMPILING SUCCESS"
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setLoadingLines((prev) => [...prev, lines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        sessionStorage.setItem('portfolio_preloaded', 'true');
        setTimeout(() => setLoading(false), 300);
      }
    }, 280);

    return () => clearInterval(interval);
  }, [pathname]);

  // Keyboard shortcut Ctrl + K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowPalette(prev => !prev);
      }
      if (e.key === 'Escape') {
        setShowPalette(false);
        setShowResumeModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Keyboard navigation listener (ArrowUp and ArrowDown)
  useEffect(() => {
    const handleArrowScroll = (e) => {
      // Discard keybinds if an input/textarea has focus
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || showPalette || showResumeModal) return;

      const activeSections = recruiterMode
        ? ['about', 'skills', 'projects', 'certifications', 'contact']
        : ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'stats', 'contact'];

      const scrollPos = window.scrollY + window.innerHeight / 3;
      let currentIndex = 0;

      for (let i = activeSections.length - 1; i >= 0; i--) {
        const secEl = document.getElementById(activeSections[i]);
        if (secEl && scrollPos >= secEl.offsetTop) {
          currentIndex = i;
          break;
        }
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = Math.min(currentIndex + 1, activeSections.length - 1);
        const target = document.getElementById(activeSections[nextIdx]);
        target?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = Math.max(currentIndex - 1, 0);
        const target = document.getElementById(activeSections[prevIdx]);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleArrowScroll);
    return () => window.removeEventListener('keydown', handleArrowScroll);
  }, [recruiterMode, showPalette, showResumeModal]);

  // Focus palette input when opened
  useEffect(() => {
    if (showPalette) {
      setSearchQuery('');
      setPaletteIndex(0);
      setTimeout(() => paletteInputRef.current?.focus(), 50);
    }
  }, [showPalette]);

  const scrollToId = (id) => {
    setShowPalette(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const paletteItems = [
    { name: 'About Bindu Makam', desc: 'Read background and milestones', category: 'General', icon: GraduationCap, action: () => scrollToId('about') },
    { name: 'Technical Skills Arsenal', desc: 'MERN stack, languages & databases', category: 'Skills', icon: Sparkles, action: () => scrollToId('skills') },
    { name: 'TravelMithra Project Details', desc: 'Case study of smart tourism system', category: 'Projects', icon: FolderGit2, action: () => scrollToId('projects') },
    { name: 'TaskFlow Management System', desc: 'MERN stack drag-and-drop workspace', category: 'Projects', icon: FolderGit2, action: () => scrollToId('projects') },
    { name: 'Verified Certificates Hub', desc: 'CodeAlpha, MathWorks & Newton credentials', category: 'Credentials', icon: Award, action: () => scrollToId('certifications') },
    { name: 'Contact & Hire Channels', desc: 'Send hiring message / social profiles', category: 'General', icon: Terminal, action: () => scrollToId('contact') },
    { 
      name: recruiterMode ? 'Deactivate Recruiter Mode' : 'Activate Recruiter Mode', 
      desc: recruiterMode ? 'Restore full immersive dashboard HUD' : 'Enable streamlined, single-view list resume', 
      category: 'System', 
      icon: Sliders,
      action: () => {
        setRecruiterMode(!recruiterMode);
        setShowPalette(false);
      } 
    },
    { 
      name: 'Preview Resume PDF', 
      desc: 'View verified CV directly in dashboard', 
      category: 'Resume', 
      icon: Command,
      action: () => {
        setShowResumeModal(true);
        setShowPalette(false);
      } 
    }
  ];

  const filteredItems = paletteItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePaletteKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPaletteIndex(prev => Math.min(prev + 1, filteredItems.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPaletteIndex(prev => Math.max(prev - 0, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[paletteIndex]) {
        filteredItems[paletteIndex].action();
      }
    }
  };

  if (pathname !== '/' && pathname !== '' && pathname !== '/index.html') {
    return (
      <div className="min-h-screen bg-[#03060d] text-white flex flex-col justify-center items-center p-6 text-center select-none font-mono relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyber-pink/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="glassmorphism max-w-lg p-10 rounded-3xl border border-cyber-pink/30 space-y-6 shadow-[0_0_50px_rgba(236,72,153,0.15)] relative">
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-cyber-pink animate-pulse" />
          
          <h1 className="text-3xl font-black text-cyber-pink tracking-tight mb-2 animate-pulse">404 // SYSTEM ERROR</h1>
          <p className="text-sm text-gray-300 font-light leading-relaxed">
            Requested route <code className="text-cyber-cyan bg-white/5 px-2 py-1 rounded">{pathname}</code> is not registered on this system node.
          </p>
          
          <div className="w-12 h-[1px] bg-white/10 mx-auto" />
          
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyber-purple to-cyber-cyan text-white text-xs font-bold rounded-xl hover:shadow-[0_0_20px_rgba(192,132,252,0.4)] transition-all cursor-pointer"
          >
            <span>Return to Portfolio</span>
            <span>➔</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          /* Preloader Boot Terminal */
          <motion.div
            key="preloader"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#030712] flex items-center justify-center p-6"
          >
            <div className="max-w-md w-full glassmorphism p-6 md:p-8 rounded-2xl border border-cyber-purple/30 shadow-[0_0_40px_rgba(192,132,252,0.15)] font-mono text-xs text-cyber-cyan leading-relaxed relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]" />
              
              <div className="flex items-center gap-2 border-b border-cyber-purple/20 pb-4 mb-4">
                <Terminal className="w-4 h-4 text-cyber-purple animate-pulse" />
                <span className="font-bold text-cyber-purple tracking-widest">BOOT_TERMINAL // V1.2</span>
              </div>
              
              <div className="space-y-2 select-none">
                {loadingLines.map((line, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-cyber-purple font-bold">&gt;</span>
                    <span>{line}</span>
                  </div>
                ))}
                {loadingLines.length < 4 && (
                  <div className="flex gap-2">
                    <span className="text-cyber-purple font-bold">&gt;</span>
                    <span className="w-2.5 h-4 bg-cyber-cyan animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Main Developer Portfolio Application */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative min-h-screen w-full flex flex-col bg-[#030712]"
          >
            {/* Interactive Particle & Cursor Glow Background Canvas */}
            <BackgroundEffect />
            <CursorGlow />

            {/* Glowing moving gradient mesh behind background */}
            <div className="fixed inset-0 gradient-mesh -z-20 pointer-events-none opacity-60" />

            {/* Sticky Professional Navigation Header */}
            <header className="fixed top-4 left-4 right-4 z-40 flex justify-between items-center pointer-events-none">
              {/* Left: Brand/Status Badge */}
              <div className="glassmorphism px-3.5 py-1.5 rounded-full border border-cyber-cyan/20 text-[10px] font-mono text-cyber-cyan flex items-center gap-2 pointer-events-auto shadow-lg backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                <span>SYS_STATUS: READY</span>
              </div>

              {/* Right: Premium Navigation Widget Controls */}
              <div className="flex items-center gap-2 pointer-events-auto">
                {/* Search / Command palette trigger */}
                <button 
                  onClick={() => setShowPalette(true)}
                  className="hidden sm:flex items-center gap-1.5 glassmorphism px-3.5 py-1.5 rounded-full text-[10px] font-mono text-gray-400 hover:text-white border border-white/5 hover:border-cyber-purple/40 transition-all cursor-pointer shadow-lg backdrop-blur-md"
                >
                  <Search className="w-3 h-3" />
                  <span>Search</span>
                  <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[8px] border border-white/15">Ctrl K</kbd>
                </button>

                {/* Recruiter Mode Switch */}
                <button 
                  onClick={() => setRecruiterMode(!recruiterMode)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-mono border transition-all cursor-pointer shadow-lg backdrop-blur-md ${
                    recruiterMode 
                      ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan shadow-[0_0_12px_rgba(34,211,238,0.25)]' 
                      : 'glassmorphism border-white/5 text-gray-400 hover:text-white hover:border-cyber-purple/30'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${recruiterMode ? 'bg-cyber-cyan animate-pulse' : 'bg-gray-500'}`} />
                  <span>{recruiterMode ? 'RECRUITER: ON' : 'RECRUITER MODE'}</span>
                </button>

                {/* Resume Modal Button */}
                <button 
                  onClick={() => setShowResumeModal(true)}
                  className="flex items-center gap-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan hover:from-cyber-purple-dark hover:to-cyber-cyan-dark text-black font-semibold text-[10px] font-mono px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(192,132,252,0.3)] transition-all cursor-pointer border-none"
                >
                  <span>RESUME</span>
                </button>
              </div>
            </header>

            {/* Recruiter Mode Status Banner */}
            {recruiterMode && (
              <div className="fixed top-18 left-0 right-0 z-30 mx-auto w-fit pointer-events-none px-4">
                <motion.div 
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="glassmorphism border-cyber-cyan/35 px-4 py-1.5 rounded-xl text-[9px] font-mono text-cyber-cyan shadow-[0_0_15px_rgba(34,211,238,0.1)] flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-ping" />
                  <span>[RECRUITER MODE ACTIVE]: FILTERING STREAMLINED RESUME DATA SECTIONS</span>
                </motion.div>
              </div>
            )}

            {/* Application Scroll Sections */}
            <main className="flex-1 w-full pb-32">
              <Hero />
              {recruiterMode ? (
                <>
                  <RecruiterQuickView />
                  <About />
                  <Skills />
                  <Projects />
                  <Experience />
                  <Certifications />
                  <Stats />
                  <DeveloperProfiles />
                  <GithubActivity />
                  <Contact />
                </>
              ) : (
                <>
                  <About />
                  <RecruiterQuickView />
                  <Skills />
                  <Projects />
                  <Experience />
                  <Certifications />
                  <Stats />
                  <DeveloperProfiles />
                  <GithubActivity />
                  <Contact />
                </>
              )}
            </main>

            {/* Navigation & AI Assistant Floating Elements */}
            <FloatingDock recruiterMode={recruiterMode} />
            <ChatbotWidget />

            {/* Custom Footer */}
            <footer className="w-full py-8 border-t border-white/5 bg-[#050914] text-center font-mono text-[9px] md:text-xs text-gray-500 tracking-wider z-10">
              <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <span>© {new Date().getFullYear()} {portfolioConfig.personalInfo.name.toUpperCase()}. ALL RIGHTS RESERVED.</span>
                
                {/* Clickable Social icons in footer */}
                <div className="flex items-center gap-4 text-gray-400">
                  <a
                    href={portfolioConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyber-cyan transition-colors"
                    title="View GitHub Profile"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                  <a
                    href={portfolioConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyber-cyan transition-colors"
                    title="View LinkedIn Profile"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href={portfolioConfig.socials.codechef}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyber-cyan transition-colors"
                    title="View CodeChef Profile"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3c-1.2 0-2.2.8-2.5 1.8-.7-.2-1.5-.1-2.1.3-.8.5-1.1 1.5-.7 2.4l.2.4-1.2.6C4.8 9 4.3 10.2 4.7 11.4c.3 1.1 1.3 1.8 2.4 1.8h9.8c1.1 0 2.1-.7 2.4-1.8.3-1.2-.2-2.4-1.2-2.9l-1.2-.6.2-.4c.4-.9.1-1.9-.7-2.4-.6-.4-1.4-.5-2.1-.3-.3-1-.9-1.8-2.1-1.8zm-5 12c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2H7z" />
                    </svg>
                  </a>
                  <a
                    href={`mailto:${portfolioConfig.socials.email}`}
                    className="hover:text-cyber-cyan transition-colors"
                    title="Send Email"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </a>
                </div>

                <span className="text-cyber-purple">SYS_PORTFOLIO // SECURE_SHA256_ENCRYPTED</span>
              </div>
            </footer>

            {/* Premium Command Palette Modal Overlay */}
            <AnimatePresence>
              {showPalette && (
                <div 
                  className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/85 backdrop-blur-md"
                  onClick={() => setShowPalette(false)}
                >
                  <motion.div
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -15, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#080d1a] border border-white/10 w-full max-w-xl rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(192,132,252,0.15)] flex flex-col"
                  >
                    {/* Command Search Input Bar */}
                    <div className="flex items-center gap-3 p-4 border-b border-white/5 bg-black/20">
                      <Search className="w-4 h-4 text-cyber-purple" />
                      <input
                        ref={paletteInputRef}
                        type="text"
                        placeholder="Search sections, projects, credentials, or commands..."
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setPaletteIndex(0);
                        }}
                        onKeyDown={handlePaletteKeyDown}
                        className="flex-1 bg-transparent text-sm text-white border-none outline-none font-mono placeholder-gray-500 focus:ring-0"
                      />
                      <kbd className="hidden sm:inline-block bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-[9px] font-mono text-gray-500">ESC</kbd>
                    </div>

                    {/* Results lists */}
                    <div className="max-h-[320px] overflow-y-auto p-2 space-y-1 scrollbar-thin">
                      {filteredItems.length > 0 ? (
                        filteredItems.map((item, idx) => {
                          const Icon = item.icon;
                          const isSelected = idx === paletteIndex;

                          return (
                            <button
                              key={idx}
                              onClick={item.action}
                              onMouseEnter={() => setPaletteIndex(idx)}
                              className={`w-full text-left p-3 rounded-xl flex items-center justify-between transition-all cursor-pointer border-none ${
                                isSelected 
                                  ? 'bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20 shadow-[0_0_10px_rgba(192,132,252,0.1)]' 
                                  : 'text-gray-300 hover:text-white border border-transparent'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${isSelected ? 'bg-cyber-purple/20 text-cyber-purple' : 'bg-white/5 text-gray-400'}`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="font-mono text-xs">
                                  <div className="font-bold">{item.name}</div>
                                  <div className="text-[10px] text-gray-500 font-light mt-0.5">{item.desc}</div>
                                </div>
                              </div>
                              <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-gray-500">
                                {item.category}
                              </span>
                            </button>
                          );
                        })
                      ) : (
                        <div className="text-center py-8 text-xs font-mono text-gray-500">
                          No matching search results found. Try "skills", "projects", "resume".
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Premium Resume Preview Modal */}
            <AnimatePresence>
              {showResumeModal && (
                <div 
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
                  onClick={() => setShowResumeModal(false)}
                >
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#060a16] border border-white/10 rounded-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(192,132,252,0.2)]"
                  >
                    {/* Modal Header */}
                    <div className="p-4 bg-black/40 border-b border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple">
                          <Terminal className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white font-mono leading-tight">resume_preview.pdf</h3>
                          <p className="text-[10px] text-cyber-cyan font-mono">VERIFIED STUDENT PORTFOLIO PROFILE</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {/* Download button */}
                        <a 
                          href="/resume.pdf"
                          download="Makam_Bindu_Resume.pdf"
                          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-cyber-cyan/40 transition-colors flex items-center gap-1.5 text-xs font-mono"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Download</span>
                        </a>

                        {/* Open in new tab */}
                        <a 
                          href="/resume.pdf"
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-cyber-purple/40 transition-colors flex items-center gap-1.5 text-xs font-mono"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">New Tab</span>
                        </a>

                        <button
                          onClick={() => setShowResumeModal(false)}
                          className="p-2 rounded-lg bg-black/40 border border-white/10 hover:border-cyber-pink/40 hover:bg-cyber-pink/15 text-white transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* PDF viewer preview container */}
                    <div className="flex-1 bg-black/50 p-4 flex flex-col justify-center items-center relative overflow-hidden">
                      {/* Responsive iframe or alert if mobile */}
                      <div className="w-full h-full rounded-xl overflow-hidden border border-white/5 bg-[#030712] relative">
                        <iframe 
                          src="/resume.pdf#toolbar=0" 
                          title="Bindu Resume Preview" 
                          className="w-full h-full block border-none"
                        />
                        {/* Overlay text on mobile indicating optimized view */}
                        <div className="absolute bottom-4 left-4 right-4 bg-[#080d1a]/95 border border-cyber-cyan/30 rounded-xl p-4 text-center sm:hidden shadow-xl backdrop-blur-md pointer-events-none">
                          <p className="text-[10px] font-mono text-cyber-cyan mb-1.5 uppercase font-bold">// MOBILE DISPLAY TIP</p>
                          <p className="text-[11px] text-gray-300 leading-normal">
                            If preview doesn't load on your screen, tap the "Download" or "New Tab" button in the upper header to view/save the full PDF.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
