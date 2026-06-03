import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Home, User, Cpu, FolderGit2, History, ShieldCheck, BarChart3, Mail } from 'lucide-react';

const dockItems = [
  { label: 'Home', icon: Home, targetId: 'home' },
  { label: 'About', icon: User, targetId: 'about' },
  { label: 'Skills', icon: Cpu, targetId: 'skills' },
  { label: 'Projects', icon: FolderGit2, targetId: 'projects' },
  { label: 'Experience', icon: History, targetId: 'experience' },
  { label: 'Certs', icon: ShieldCheck, targetId: 'certifications' },
  { label: 'Stats', icon: BarChart3, targetId: 'stats' },
  { label: 'Contact', icon: Mail, targetId: 'contact' },
];

export default function FloatingDock({ recruiterMode = false }) {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Keep dock items stable to maintain layout navigation
  const currentDockItems = dockItems;

  // Scroll Progress Bar Setup
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = currentDockItems.map(item => document.getElementById(item.targetId));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(currentDockItems[i].targetId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentDockItems]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-cyan z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Floating Dock */}
      <div className="fixed bottom-6 left-0 right-0 mx-auto w-fit z-40 px-4">
        <motion.div 
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="glassmorphism-dock px-4 py-3 rounded-2xl flex items-end gap-4"
        >
          {currentDockItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeSection === item.targetId;
            const isHovered = hoveredIndex === idx;

            // Calculate scaling values dynamically based on proximity (simulated simple dock scale)
            let size = 48; // default size in px
            if (hoveredIndex !== null) {
              const dist = Math.abs(hoveredIndex - idx);
              if (dist === 0) size = 62;
              else if (dist === 1) size = 54;
            }

            return (
              <div
                key={item.targetId}
                className="relative flex flex-col items-center justify-end"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ height: '70px' }} // fixed height to prevent dock items jumping up
              >
                {/* Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0, 
                    y: isHovered ? -40 : 10,
                    scale: isHovered ? 1 : 0.8 
                  }}
                  transition={{ duration: 0.15 }}
                  className="absolute pointer-events-none text-xs font-mono font-medium text-white px-2 py-1 glassmorphism rounded-md whitespace-nowrap border border-cyber-purple/30 z-50 animate-fade-in"
                >
                  {item.label}
                </motion.div>

                {/* Dock Button */}
                <motion.button
                  onClick={() => scrollToSection(item.targetId)}
                  animate={{
                    width: size,
                    height: size,
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`flex items-center justify-center rounded-xl relative overflow-visible transition-colors cursor-pointer ${
                    isActive 
                      ? 'bg-gradient-to-tr from-cyber-purple/40 to-cyber-cyan/40 border border-cyber-purple/50 shadow-[0_0_15px_rgba(192,132,252,0.3)]' 
                      : 'bg-white/5 border border-white/10 hover:bg-white/15'
                  }`}
                >
                  <Icon 
                    className={`w-[45%] h-[45%] transition-colors ${
                      isActive ? 'text-cyber-cyan' : 'text-gray-400 group-hover:text-white'
                    }`} 
                  />

                  {/* Indicator Dot */}
                  {isActive && (
                    <motion.span 
                      layoutId="activeDot"
                      className="absolute -bottom-1 w-1 h-1 bg-cyber-cyan rounded-full shadow-[0_0_8px_#22d3ee]"
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                  )}
                </motion.button>
              </div>
            );
          })}
        </motion.div>
      </div>
    </>
  );
}
