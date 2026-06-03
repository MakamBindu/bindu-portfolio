import { motion } from 'framer-motion';
import { ShieldCheck, Calendar, Briefcase, GraduationCap, Award, Code2, Check, User } from 'lucide-react';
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

const MailIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function RecruiterQuickView() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="recruiter-quick-view" className="py-24 px-6 max-w-6xl mx-auto relative">
      {/* Background glow banner */}
      <div className="absolute left-1/3 top-1/4 w-[350px] h-[350px] bg-cyber-pink/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-pink mb-2">03 / FAST_TRACK</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          RECRUITER <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">QUICK VIEW</span>
        </h2>
        <p className="text-xs font-mono text-gray-500 mt-2">Evaluate candidate qualifications in under 20 seconds</p>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Grid Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Professional Snapshot (5 Columns) */}
        <div className="lg:col-span-5 glassmorphism p-6 rounded-3xl border border-white/5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-purple/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
              <div className="w-10 h-10 rounded-xl bg-cyber-purple/10 border border-cyber-purple/20 flex items-center justify-center text-cyber-purple">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white leading-tight">{portfolioConfig.personalInfo.name}</h3>
                <p className="text-[10px] font-mono text-cyber-cyan">INTEGRATED M.TECH STUDENT</p>
              </div>
            </div>

            <div className="space-y-4 text-xs font-mono text-gray-300">
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-gray-500">Degree</span>
                <span className="text-white font-semibold">{portfolioConfig.education.degree}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-gray-500">University</span>
                <span className="text-white font-semibold">{portfolioConfig.education.university}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-gray-500">Academic CGPA</span>
                <span className="text-cyber-green font-bold">{portfolioConfig.education.cgpa} / 10.0</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-gray-500">Active Focus</span>
                <span className="text-cyber-pink font-semibold">Java, DSA & MERN Stack</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-500">Internship Duration</span>
                <span className="text-white font-semibold">1-Month Remote</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
            {/* Recruiter Quick Links */}
            <div className="flex justify-around items-center text-gray-400">
              <a
                href={portfolioConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyber-cyan transition-colors"
                title="View GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyber-cyan transition-colors"
                title="View LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioConfig.socials.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyber-cyan transition-colors"
                title="View CodeChef Profile"
              >
                <CodeChefIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${portfolioConfig.socials.email}`}
                className="hover:text-cyber-cyan transition-colors"
                title="Send Email"
              >
                <MailIcon className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyber-purple to-cyber-pink text-white font-mono text-xs font-bold hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all cursor-pointer text-center"
            >
              Contact Candidate Now
            </button>
          </div>
        </div>

        {/* Right Side: Key Competencies & Projects (7 Columns) */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Key Skill Sets */}
          <div className="glassmorphism p-6 rounded-3xl border border-white/5 space-y-4">
            <h4 className="text-xs font-mono text-cyber-cyan uppercase tracking-wider flex items-center gap-1.5 font-bold">
              <Code2 className="w-4 h-4 text-cyber-cyan" />
              Primary Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {portfolioConfig.skills.categories.frontend.concat(portfolioConfig.skills.categories.languages).slice(0, 8).map((skill, idx) => (
                <span key={idx} className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                  {skill}
                </span>
              ))}
            </div>
            
            <h4 className="text-xs font-mono text-cyber-purple uppercase tracking-wider flex items-center gap-1.5 font-bold pt-2">
              <Briefcase className="w-4 h-4 text-cyber-purple" />
              Verified Internship
            </h4>
            <div className="text-[11px] font-sans text-gray-400 font-light leading-relaxed">
              <strong className="text-white font-semibold">{portfolioConfig.certifications.featured[0].title}</strong> @ {portfolioConfig.certifications.featured[0].issuer} ({portfolioConfig.certifications.featured[0].date}). {portfolioConfig.certifications.featured[0].desc}
            </div>
          </div>

          {/* Key Projects & Certificates */}
          <div className="glassmorphism p-6 rounded-3xl border border-white/5 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-mono text-cyber-pink uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <Check className="w-4 h-4 text-cyber-pink" />
                Featured Projects
              </h4>
              <ul className="text-[11px] font-mono text-gray-300 space-y-1.5">
                {portfolioConfig.projects.slice(0, 3).map((project, idx) => (
                  <li key={idx} className="flex items-center gap-2 cursor-pointer hover:text-cyber-cyan transition-colors" onClick={() => handleScrollTo('projects')}>
                    <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-cyber-cyan animate-pulse' : idx === 1 ? 'bg-cyber-purple' : 'bg-cyber-pink'}`} />
                    {project.title} ({project.subtitle})
                  </li>
                ))}
              </ul>

              <h4 className="text-xs font-mono text-cyber-cyan uppercase tracking-wider flex items-center gap-1.5 font-bold pt-2">
                <Award className="w-4 h-4 text-cyber-cyan" />
                Verified Certificates
              </h4>
              <ul className="text-[11px] font-sans text-gray-400 space-y-1">
                {portfolioConfig.certifications.featured.slice(0, 3).map((cert, idx) => (
                  <li key={idx}>• {cert.issuer} {cert.title}</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
