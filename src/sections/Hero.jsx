import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Terminal, 
  ChevronDown, 
  Download, 
  Eye, 
  Code2, 
  Database,
  Cpu
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const CodeChefIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3c-1.2 0-2.2.8-2.5 1.8-.7-.2-1.5-.1-2.1.3-.8.5-1.1 1.5-.7 2.4l.2.4-1.2.6C4.8 9 4.3 10.2 4.7 11.4c.3 1.1 1.3 1.8 2.4 1.8h9.8c1.1 0 2.1-.7 2.4-1.8.3-1.2-.2-2.4-1.2-2.9l-1.2-.6.2-.4c.4-.9.1-1.9-.7-2.4-.6-.4-1.4-.5-2.1-.3-.3-1-.9-1.8-2.1-1.8zm-5 12c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2H7z" />
  </svg>
);

const titles = [
  "MERN Stack Developer",
  "Full Stack Developer",
  "Java & DSA Learner",
  "Integrated M.Tech CSE Student",
  "AI & Agentic Systems Explorer"
];

const floatingTech = [
  { icon: Code2, x: "12%", y: "15%", delay: 0, color: "text-cyber-purple" },
  { icon: Database, x: "85%", y: "25%", delay: 1.5, color: "text-cyber-cyan" },
  { icon: Cpu, x: "8%", y: "70%", delay: 0.8, color: "text-cyber-pink" },
  { icon: Terminal, x: "78%", y: "65%", delay: 2.2, color: "text-cyber-green" }
];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentTitle = titles[titleIdx];
    const typingSpeed = isDeleting ? 25 : 55;

    if (!isDeleting && displayText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setTitleIdx((prev) => (prev + 1) % titles.length);
      }, 0);
    } else {
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIdx]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="min-h-screen w-full flex flex-col justify-center items-center relative px-6 py-24 overflow-hidden"
    >
      {/* Background radial spotlight glow overlay */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Technology Icons in Background */}
      {floatingTech.map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={idx}
            className={`absolute hidden md:block ${item.color} opacity-20`}
            style={{ left: item.x, top: item.y }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut"
            }}
          >
            <Icon className="w-8 h-8" />
          </motion.div>
        );
      })}

      {/* Main Grid: Left Side Text, Right Side Avatar */}
      <div className="max-w-6xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side Column */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start order-2 lg:order-1">
          {/* Hacker/Hologram tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-mono mb-6 tracking-widest shadow-[0_0_15px_rgba(192,132,252,0.1)] w-fit"
          >
            <Terminal className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
            <span>SYSTEM_ONLINE // PORTFOLIO_V1.0</span>
          </motion.div>

          {/* Bindu Main Name */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 leading-none"
          >
            <span className="text-white">HI, I'M </span>
            <span className="bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-cyan bg-clip-text text-transparent animate-text-glow font-black drop-shadow-[0_0_30px_rgba(192,132,252,0.2)]">
              BINDU MAKAM
            </span>
          </motion.h1>

          {/* Dynamic Typewriter Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-10 text-lg sm:text-2xl md:text-3xl font-mono text-gray-300 mb-6 flex items-center justify-center lg:justify-start"
          >
            <span className="text-cyber-cyan mr-1">&gt; </span>
            <span>{displayText}</span>
            <span className="w-2.5 h-6 sm:h-8 bg-cyber-cyan ml-1 animate-pulse" />
          </motion.div>

          {/* Student Profile short info */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-xl text-xs sm:text-sm md:text-base text-gray-400 font-light mb-8 leading-relaxed text-center lg:text-left"
          >
            I am an Integrated M.Tech Computer Science student at VIT-AP University passionate about full-stack web development, Java programming, and problem solving. I enjoy building scalable web applications, exploring modern technologies, and continuously improving my technical skills.
          </motion.p>

          {/* Action Buttons Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start items-center w-full"
          >
            {/* Primary Action */}
            <button
              onClick={() => handleScrollTo('projects')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-cyan text-white font-mono text-xs hover:shadow-[0_0_20px_rgba(192,132,252,0.5)] hover:scale-103 active:scale-97 transition-all cursor-pointer flex items-center justify-center gap-1.5 group"
            >
              Explore Projects
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Resume Preview */}
            <a
              href={portfolioConfig.socials.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl glassmorphism border border-cyber-pink/40 text-cyber-pink font-mono text-xs flex items-center justify-center gap-1.5 hover:bg-cyber-pink/10 hover:shadow-[0_0_15px_rgba(236,72,153,0.15)] hover:scale-103 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Preview Resume
            </a>

            {/* Resume Download */}
            <a
              href={portfolioConfig.socials.resumeUrl}
              download={portfolioConfig.socials.resumeDownloadName}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl glassmorphism border border-white/10 text-gray-300 font-mono text-xs flex items-center justify-center gap-1.5 hover:bg-white/5 hover:scale-103 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </a>

            {/* Social Links Panel */}
            <div className="flex gap-3 mt-4 sm:mt-0 w-full sm:w-auto justify-center">
              <a
                href={portfolioConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glassmorphism border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
                title="View GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glassmorphism border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10 hover:border-cyber-cyan/50 transition-all cursor-pointer"
                title="View LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioConfig.socials.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glassmorphism border border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:border-amber-500/50 transition-all cursor-pointer"
                title="View CodeChef Profile"
              >
                <CodeChefIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side Column: Illustrated Avatar Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2"
        >
          <div className="relative group w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80">
            {/* Glowing Backdrop Layers */}
            <div className="absolute -inset-2 bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-cyan rounded-full blur-md opacity-60 group-hover:opacity-80 transition duration-1000 group-hover:duration-200 animate-pulse" />
            <div className="absolute inset-0 bg-cyber-dark rounded-full border border-white/10 overflow-hidden relative shadow-[0_0_50px_rgba(192,132,252,0.15)] flex items-center justify-center">
              <img 
                src="/avatar.png" 
                alt="Bindu Makam Developer Avatar" 
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
            </div>
          </div>
        </motion.div>

      </div>

      {/* Down arrow indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono tracking-widest text-gray-500">SCROLL DOWN</span>
        <ChevronDown className="w-4 h-4 text-cyber-cyan animate-bounce" />
      </div>
    </section>
  );
}
