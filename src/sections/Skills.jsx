import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';

const skillCategories = [
  {
    title: "1. Frontend Development",
    glowClass: "glow-purple",
    textColor: "text-cyber-purple",
    skills: [
      { name: "React.js", level: "Intermediate", proof: "Built TaskFlow and TravelMithra frontend dashboards with modular React structure" },
      { name: "JavaScript (ES6+)", level: "Intermediate", proof: "Core scripting language used for dynamic DOM actions, state updates, and chatbot widgets" },
      { name: "HTML & CSS", level: "Intermediate", proof: "Designed responsive, clean semantic wireframes and standard web layout structures" }
    ]
  },
  {
    title: "2. Backend Development",
    glowClass: "glow-cyan",
    textColor: "text-cyber-cyan",
    skills: [
      { name: "Node.js", level: "Intermediate", proof: "Created API routing and backend server entrypoints for MERN projects" },
      { name: "Express.js", level: "Intermediate", proof: "Implemented secure endpoints, parameter validation, and user sessions" }
    ]
  },
  {
    title: "3. Programming Languages",
    glowClass: "glow-green",
    textColor: "text-cyber-green",
    skills: [
      { name: "Java", level: "Intermediate", proof: "Primary language for academic coursework, OOP design, and ongoing DSA training" },
      { name: "JavaScript", level: "Intermediate", proof: "Used for full-stack application development, scripting, and client-side logic" },
      { name: "Python", level: "Beginner", proof: "Learning Python for AI and automation. Completed Python & Artificial Intelligence Bootcamp." }
    ]
  },
  {
    title: "4. Databases",
    glowClass: "glow-pink",
    textColor: "text-cyber-pink",
    skills: [
      { name: "MongoDB", level: "Beginner-Intermediate", proof: "Utilized in MERN projects for user sessions, booking logs, and workspace schemas" },
      { name: "SQL", level: "Certified Beginner", proof: "Certified in SQL Basics. Practiced relational database queries and database fundamentals." }
    ]
  },
  {
    title: "5. Developer Tools",
    glowClass: "glow-purple",
    textColor: "text-cyber-purple",
    skills: [
      { name: "Git & GitHub", level: "Intermediate", proof: "Version control for all projects, pull requests, and collaborative code submissions" },
      { name: "VS Code", level: "Advanced", proof: "Primary local coding workspace equipped with debugging and terminal workflows" }
    ]
  }
];

const learningBadges = [
  { name: "Java & DSA", state: "Actively Practicing", label: "Intermediate Level", color: "from-cyber-purple to-cyber-pink" },
  { name: "Python for AI", state: "Learning", label: "Foundation Stage", color: "from-cyber-cyan to-cyber-purple" },
  { name: "Agentic Systems", state: "Exploring", label: "RAG & Agent Flowise", color: "from-cyber-pink to-cyber-green" },
  { name: "System Design", state: "Upcoming Goal", label: "Basics & Patterns", color: "from-cyber-green to-cyber-cyan" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto relative overflow-hidden">
      {/* Background radial spotlight */}
      <div className="absolute left-1/4 bottom-1/4 w-[350px] h-[350px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-purple mb-2">02 / CAPABILITIES</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          TECHNICAL <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">ARSENAL</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={catIdx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: catIdx * 0.05 }}
            className="glassmorphism p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col"
          >
            {/* Visual glow indicator */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
              category.glowClass === 'glow-purple' 
                ? 'from-cyber-purple to-cyber-pink' 
                : category.glowClass === 'glow-cyan' 
                ? 'from-cyber-cyan to-cyber-purple' 
                : category.glowClass === 'glow-green'
                ? 'from-cyber-green to-cyber-cyan'
                : 'from-cyber-pink to-cyber-purple'
            }`} />

            <h3 className={`text-base font-bold font-sans mb-6 tracking-wider uppercase flex items-center gap-2 ${category.textColor}`}>
              <ShieldCheck className="w-4 h-4" />
              {category.title}
            </h3>

            <div className="space-y-4 flex-1">
              {category.skills.map((skill, skillIdx) => (
                <motion.div 
                  key={skillIdx} 
                  className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all space-y-1.5 flex flex-col justify-between"
                  whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-white text-xs font-bold font-sans">{skill.name}</span>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                      skill.level === 'Advanced' 
                        ? 'bg-cyber-green/10 border-cyber-green/30 text-cyber-green'
                        : skill.level === 'Intermediate'
                        ? 'bg-cyber-cyan/10 border-cyber-cyan/30 text-cyber-cyan'
                        : 'bg-cyber-pink/10 border-cyber-pink/30 text-cyber-pink'
                    }`}>
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-light leading-relaxed">
                    {skill.proof}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Currently Learning Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 glassmorphism p-8 rounded-2xl border border-cyber-cyan/30 relative overflow-hidden"
      >
        <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-pink animate-pulse" />
        
        <div className="flex flex-col items-start gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyber-cyan/10 flex items-center justify-center text-cyber-cyan animate-pulse border border-cyber-cyan/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-sans uppercase tracking-wider flex items-center gap-2">
                6. Currently Learning Focus
                <Sparkles className="w-4 h-4 text-cyber-pink animate-pulse" />
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-0.5">Active engineering systems compiling in background</p>
            </div>
          </div>

          {/* Interactive Progression Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {learningBadges.map((badge, idx) => (
              <div key={idx} className="p-4.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-cyan/30 transition-all flex flex-col justify-between relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-white font-mono">{badge.name}</span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/40 border border-white/5 text-cyber-cyan font-semibold">{badge.state}</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 block mt-2">// PROGRESSION LEVEL:</span>
                  <span className="text-xs text-gray-300 font-sans font-medium block mt-1">{badge.label}</span>
                </div>
                
                {/* Visual state line indicator */}
                <div className={`w-full h-1 mt-4 rounded bg-gradient-to-r ${badge.color}`} />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
