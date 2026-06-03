import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Code, GitFork, FileText, GraduationCap } from 'lucide-react';

function StatCounter({ value, duration = 1.5, delay = 0, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let frameId;
    let timer = setTimeout(() => {
      const startTime = performance.now();
      const end = parseFloat(value);
      const totalMiliseconds = duration * 1000;

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / totalMiliseconds, 1);
        
        // Quad ease out
        const easeProgress = progress * (2 - progress);
        const currentValue = easeProgress * end;

        if (value.includes('.')) {
          setCount(currentValue.toFixed(2));
        } else {
          setCount(Math.floor(currentValue));
        }

        if (progress < 1) {
          frameId = requestAnimationFrame(updateCount);
        } else {
          setCount(value);
        }
      };

      frameId = requestAnimationFrame(updateCount);
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value, duration, delay, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  const stats = [
    {
      icon: Award,
      label: "Verified Certificates",
      value: "8",
      suffix: "+",
      color: "text-cyber-cyan",
      borderColor: "border-cyber-cyan/20",
      link: "#certifications"
    },
    {
      icon: Code,
      label: "Major Projects",
      value: "3",
      suffix: "",
      color: "text-cyber-purple",
      borderColor: "border-cyber-purple/20",
      link: "#projects"
    },
    {
      icon: GitFork,
      label: "Internship Completed",
      value: "1",
      suffix: "",
      color: "text-cyber-pink",
      borderColor: "border-cyber-pink/20",
      link: "#experience"
    },
    {
      icon: FileText,
      label: "Recommendation Letter",
      value: "1",
      suffix: "",
      color: "text-cyber-green",
      borderColor: "border-cyber-green/20",
      link: "#certifications"
    },
    {
      icon: GraduationCap,
      label: "Cumulative CGPA",
      value: "8.78",
      suffix: "",
      color: "text-cyber-purple",
      borderColor: "border-cyber-purple/20",
      link: "#about"
    }
  ];

  return (
    <section id="stats" className="py-20 px-6 max-w-6xl mx-auto relative overflow-hidden">
      {/* Glow shadow light */}
      <div className="absolute right-10 bottom-10 w-[300px] h-[300px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-purple mb-2">07 / TELEMETRY</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          VERIFIED <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">METRICS</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Counters Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const cardContent = (
            <>
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-3xl md:text-4xl font-extrabold text-white font-mono tracking-tight mb-2">
                <StatCounter value={stat.value} suffix={stat.suffix} delay={idx * 0.08} />
              </span>
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider text-center px-1">
                {stat.label}
              </span>
            </>
          );

          return (
            <motion.a
              key={idx}
              href={stat.link}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.25)" }}
              className={`glassmorphism p-6 rounded-2xl border ${stat.borderColor} flex flex-col items-center text-center cursor-pointer`}
            >
              {cardContent}
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
