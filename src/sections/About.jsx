import { motion } from 'framer-motion';
import { GraduationCap, Award, Brain, Rocket, Code2, Users, HelpCircle } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function About() {
  const cards = [
    {
      icon: GraduationCap,
      title: "Education",
      desc: "Pursuing Integrated M.Tech in Computer Science & Engineering at VIT-AP University (2023 - 2028). Highly focused on software engineering paradigms.",
      accent: "from-cyber-purple/20 to-cyber-purple/5",
      border: "border-cyber-purple/30 text-cyber-purple"
    },
    {
      icon: Award,
      title: "Academic Record",
      desc: "Maintaining a stellar Cumulative CGPA of 8.78. Focused on academic excellence and hands-on MERN and database engineering projects.",
      accent: "from-cyber-cyan/20 to-cyber-cyan/5",
      border: "border-cyber-cyan/30 text-cyber-cyan"
    },
    {
      icon: Brain,
      title: "Core Focus",
      desc: "Specializing in advanced data structures, algorithmic design, database management systems (DBMS), and modern cloud web architectures.",
      accent: "from-cyber-green/20 to-cyber-green/5",
      border: "border-cyber-green/30 text-cyber-green"
    },
    {
      icon: Code2,
      title: "Web Engineering",
      desc: "Dedicated to designing high-performance interfaces, semantic structuring, clean modular React components, and responsive mobile-first layouts.",
      accent: "from-cyber-pink/20 to-cyber-pink/5",
      border: "border-cyber-pink/30 text-cyber-pink"
    },
    {
      icon: Users,
      title: "Community Participation",
      desc: "Active participant in technical clubs, webinars, workshops, hackathons, and campus coding events.",
      accent: "from-cyber-purple/20 to-cyber-purple/5",
      border: "border-cyber-purple/30 text-cyber-purple"
    },
    {
      icon: Rocket,
      title: "AI Exploration",
      desc: "Studying Python for AI, Generative AI models, and agentic workflows to build next-generation smart tools.",
      accent: "from-cyber-cyan/20 to-cyber-cyan/5",
      border: "border-cyber-cyan/30 text-cyber-cyan"
    }
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto relative overflow-hidden">
      {/* Background blur */}
      <div className="absolute right-0 top-1/3 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-cyan mb-2">01 / BACKGROUND</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          ABOUT <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">MY JOURNEY</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Intro section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-12 space-y-4 text-center md:text-left"
        >
          <h3 className="text-xl md:text-2xl font-bold text-white font-sans">Who is Bindu Makam?</h3>
          <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
            I am a Computer Science undergraduate pursuing an Integrated M.Tech at VIT-AP University. 
            With a keen interest in full-stack web architectures and software paradigms, I have designed and deployed academic and internship web applications 
            utilizing Java, JavaScript, and MERN technologies.
          </p>
          <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
            Currently, I am focusing on developing robust algorithms, mastering data structures, and exploring Generative AI and Python configurations for agentic subsystems.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start pt-2">
            {/* Tooltip for languages */}
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400">
              <span>Communication:</span>
              <span className="relative group cursor-help text-cyber-purple hover:text-cyber-cyan underline decoration-dotted decoration-cyber-purple/50 transition-colors">
                3 Languages Speakable
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 p-2.5 bg-[#080c16]/95 border border-cyber-purple/30 rounded-xl text-[10px] text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md z-30 leading-normal text-left">
                  <span className="text-[9px] font-mono text-cyber-cyan block mb-1 uppercase tracking-wider border-b border-white/5 pb-1">// LANGUAGE SKILLS</span>
                  • Telugu (Native)<br />
                  • English (Fluent)<br />
                  • Hindi (Intermediate)
                </span>
              </span>
            </div>
          </div>

          {/* Why This Portfolio Exists Callout */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-cyber-purple/10 to-cyber-cyan/10 border border-cyber-purple/20 relative overflow-hidden text-center md:text-left">
            <span className="text-[9px] font-mono text-cyber-cyan block mb-1 uppercase tracking-wider">// WHY THIS PORTFOLIO EXISTS</span>
            <p className="text-xs md:text-sm text-gray-300 italic font-sans leading-relaxed">
              "I built this portfolio to document my journey as a developer, showcase my projects, and continuously track my growth in full-stack development, Java, DSA, and AI."
            </p>
          </div>
        </motion.div>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ 
                y: -5, 
                boxShadow: "0 15px 30px rgba(0, 0, 0, 0.4)",
                borderColor: "rgba(192, 132, 252, 0.3)" 
              }}
              className="glassmorphism p-6 rounded-2xl border border-white/5 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Icon Container */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.accent} flex items-center justify-center border ${card.border.split(' ')[0]} mb-6`}>
                  <Icon className={`w-6 h-6 ${card.border.split(' ')[1]}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold font-sans text-white mb-3 tracking-wide">{card.title}</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Compressed Education Timeline */}
      <div className="mt-16">
        <h3 className="text-lg font-mono font-bold tracking-wider text-cyber-purple mb-6 uppercase text-center flex items-center justify-center gap-2">
          <GraduationCap className="w-5 h-5 text-cyber-purple" />
          Academic Milestones
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Integrated M.Tech CSE Card (2/3 width) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 glassmorphism p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-purple/5 rounded-full blur-2xl" />
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                <div>
                  <span className="text-[9px] font-mono text-cyber-purple px-2 py-0.5 rounded bg-cyber-purple/10 border border-cyber-purple/20">
                    {portfolioConfig.education.duration}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1.5 font-sans tracking-wide">{portfolioConfig.education.degree}</h4>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-cyber-cyan font-mono block">{portfolioConfig.education.university}</span>
                  <span className="text-[10px] text-gray-500 font-mono">{portfolioConfig.education.collaboration}</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                {portfolioConfig.education.details}
              </p>
            </div>

            {/* Featured highlights list */}
            <div className="mt-6 space-y-2 border-t border-white/5 pt-4">
              <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Key Academic Details:</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyber-green/10 border border-cyber-green/20 text-cyber-green font-bold">
                  CGPA: {portfolioConfig.education.cgpa}
                </span>
                {["MERN Architecture", "Java & DSA Focus", "Python & AI Modules", "Database Management"].map((pill, pIdx) => (
                  <span key={pIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/20 text-cyber-cyan">
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stacked Secondary and Intermediate Cards (1/3 width) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Intermediate Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glassmorphism p-4.5 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between flex-1"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyber-pink/5 rounded-full blur-xl" />
              <div className="flex justify-between items-start">
                <span className="text-[8px] font-mono text-cyber-pink">{portfolioConfig.education.milestones[0].duration}</span>
                <span className="text-[9px] font-mono text-cyber-pink font-bold">Score: {portfolioConfig.education.milestones[0].score}</span>
              </div>
              <h5 className="text-sm font-bold text-white mt-1.5 font-sans">{portfolioConfig.education.milestones[0].title}</h5>
              <p className="text-[10px] text-gray-500 font-mono">{portfolioConfig.education.milestones[0].school}</p>
              <p className="text-[11px] text-gray-400 mt-2 font-light">
                {portfolioConfig.education.milestones[0].desc}
              </p>
            </motion.div>

            {/* SSC Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glassmorphism p-4.5 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between flex-1"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyber-cyan/5 rounded-full blur-xl" />
              <div className="flex justify-between items-start">
                <span className="text-[8px] font-mono text-cyber-cyan">{portfolioConfig.education.milestones[1].duration}</span>
                <span className="text-[9px] font-mono text-cyber-cyan font-bold">{portfolioConfig.education.milestones[1].score}</span>
              </div>
              <h5 className="text-sm font-bold text-white mt-1.5 font-sans">{portfolioConfig.education.milestones[1].title}</h5>
              <p className="text-[10px] text-gray-500 font-mono">{portfolioConfig.education.milestones[1].school}</p>
              <p className="text-[11px] text-gray-400 mt-2 font-light">
                {portfolioConfig.education.milestones[1].desc}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
