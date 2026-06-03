import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Users, 
  Code2, 
  Trophy, 
  Briefcase, 
  Globe, 
  Brain, 
  Award,
  ChevronRight
} from 'lucide-react';

const timelineData = [
  {
    id: 1,
    year: "2023",
    title: "Integrated M.Tech CSE",
    company: "VIT-AP University",
    desc: "Started academic journey in Computer Science. Built foundations in programming, problem solving, and software development.",
    icon: GraduationCap,
    color: "from-cyber-purple to-cyber-pink",
    badge: "Academic Start",
    stage: "Completed",
    techs: ["Java", "C", "Python", "DSA Foundations"]
  },
  {
    id: 2,
    year: "2023",
    title: "Student Leadership & Community Activities",
    company: "Student Activities",
    desc: "Organized technical workshops, collaborated with student communities, and developed communication and leadership skills.",
    icon: Users,
    color: "from-cyber-cyan to-cyber-purple",
    badge: "Community Lead",
    stage: "Completed",
    techs: ["Leadership", "Agile Mgmt", "Public Speaking"]
  },
  {
    id: 3,
    year: "2023",
    title: "MATLAB Onramp Certification",
    company: "MathWorks",
    desc: "Completed MathWorks MATLAB training, mastering data vectors, programming controls, plotting, and algebraic expressions.",
    icon: Award,
    color: "from-cyber-green to-cyber-cyan",
    badge: "MathWorks Certified",
    stage: "Completed",
    techs: ["MATLAB", "Data Plotting", "Matrix Algebra"]
  },
  {
    id: 4,
    year: "2023",
    title: "Python & Artificial Intelligence Bootcamp",
    company: "DevTown in collaboration with GDSC & AWS",
    desc: "Participated in a 7-day intensive bootcamp on Python fundamentals, AI integrations, data analytics, and developer tools.",
    icon: Award,
    color: "from-cyber-pink to-cyber-purple",
    badge: "Bootcamp Graduate",
    stage: "Completed",
    techs: ["Python", "AI APIs", "Data Analytics"]
  },
  {
    id: 5,
    year: "2024",
    title: "MERN Stack Development",
    company: "Full Stack Projects",
    desc: "Learned React, Node.js, Express.js, and MongoDB. Started building full-stack applications and understanding modern web development.",
    icon: Code2,
    color: "from-cyber-purple to-cyber-cyan",
    badge: "3 Full Stack Builds",
    stage: "Completed",
    techs: ["React.js", "Node.js", "Express.js", "MongoDB"]
  },
  {
    id: 6,
    year: "2024",
    title: "Hackathons & Team Projects",
    company: "Campus Tech Labs",
    desc: "Participated in hackathons and collaborative technical events. Worked in teams to build prototypes under tight deadlines.",
    icon: Trophy,
    color: "from-cyber-cyan to-cyber-green",
    badge: "Hackathons",
    stage: "Completed",
    techs: ["Teamwork", "Agile Prototyping", "Presentations"]
  },
  {
    id: 7,
    year: "2026",
    title: "Full Stack Development Internship",
    company: "CodeAlpha",
    desc: "Worked as a remote Full Stack Intern developing project management platforms, Kanban components, and REST client integrations.",
    icon: Briefcase,
    color: "from-cyber-pink to-cyber-purple",
    badge: "1-Month Intern",
    stage: "Completed",
    techs: ["React.js", "Node.js", "REST APIs", "Kanban UI"]
  },
  {
    id: 8,
    year: "2026",
    title: "Major Project: TravelMithra",
    company: "Full Stack Travel Platform",
    desc: "Designed and developed a student-focused travel assistance platform. Focused on problem solving, user experience, and scalable architecture.",
    icon: Globe,
    color: "from-cyber-purple to-cyber-cyan",
    badge: "Featured System",
    stage: "Completed",
    techs: ["React.js", "Node.js", "MongoDB", "Express.js"]
  },
  {
    id: 9,
    year: "Current Focus",
    title: "DSA, System Design & AI Focus",
    company: "Academic Specialization",
    desc: "Actively studying advanced Data Structures & Algorithms, Java, Python programming, Generative AI models, and Agentic workflows.",
    icon: Brain,
    color: "from-cyber-green to-cyber-pink",
    badge: "Active Study",
    stage: "Active",
    techs: ["Java DSA", "System Design", "Generative AI", "Agentic AI"]
  }
];

export default function Experience() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto relative overflow-hidden">
      {/* Background neon lights */}
      <div className="absolute right-10 top-1/4 w-[250px] h-[250px] bg-cyber-purple/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute left-10 bottom-1/4 w-[250px] h-[250px] bg-cyber-cyan/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-cyan mb-2">04 / MILESTONES</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          GROWTH & <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">JOURNEY</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        {/* Central Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 pointer-events-none" />

        <div className="space-y-8">
          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            const isLeft = idx % 2 === 0;

            return (
              <div 
                key={item.id} 
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between w-full ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Indicator Dot */}
                <div className="absolute left-8 md:left-1/2 top-6 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-8 h-8 rounded-full bg-[#030712] border-2 border-cyber-purple flex items-center justify-center shadow-[0_0_10px_rgba(192,132,252,0.6)]">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.stage === 'Active' ? 'bg-cyber-pink animate-ping' : 'bg-cyber-cyan'}`} />
                </div>

                {/* Card Container */}
                <div className={`w-full md:w-[calc(50%-2.5rem)] pl-16 md:pl-0 ${isLeft ? 'md:pr-10' : 'md:pl-10'}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ 
                      y: -4, 
                      borderColor: "rgba(34, 211, 238, 0.4)",
                      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)"
                    }}
                    className="glassmorphism p-5 rounded-2xl border border-white/5 relative overflow-hidden group transition-all"
                  >
                    {/* Visual card header border gradient */}
                    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${item.color}`} />

                    <div className="flex justify-between items-start mb-3">
                      {/* Duration */}
                      <span className="text-[9px] font-mono text-cyber-cyan px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/20">
                        {item.year}
                      </span>
                      
                      {/* Custom achievement badge */}
                      <span className="text-[9px] font-mono text-cyber-purple font-medium">
                        [{item.badge}]
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-white">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-white tracking-wide font-sans group-hover:text-cyber-cyan transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    
                    <h4 className="text-[11px] font-mono text-gray-500 mb-3">
                      {item.company}
                    </h4>

                    <p className="text-xs text-gray-400 font-light leading-relaxed mb-4">
                      {item.desc}
                    </p>

                    {/* Interactive Technologies List (reveals/glows on hover) */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {item.techs.map((tech, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-400 group-hover:text-cyber-cyan group-hover:border-cyber-cyan/30 group-hover:bg-cyber-cyan/5 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Verification Action */}
                    {(item.badge.includes("Intern") || item.badge.includes("Certified") || item.badge.includes("Graduate") || item.badge.includes("MathWorks")) && (
                      <button
                        onClick={() => handleScrollTo('certifications')}
                        className="mt-4 text-[10px] font-mono text-cyber-purple hover:text-cyber-cyan transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        Verify Credential Archive
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </motion.div>
                </div>

                {/* Desktop Spacer */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
