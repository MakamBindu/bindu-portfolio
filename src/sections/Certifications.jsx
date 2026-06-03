import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Award, 
  ExternalLink, 
  Eye, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  CheckCircle,
  FileText,
  Calendar,
  BookOpen
} from 'lucide-react';

const featuredCerts = [
  {
    title: "Full Stack Development Internship",
    issuer: "CodeAlpha",
    date: "Feb 2026",
    image: "/cert_codealpha.png",
    verifyLink: "https://github.com/MakamBindu",
    actions: [
      { label: "View Certificate", file: "/cert_codealpha.png" },
      { label: "View Offer Letter", file: "/cert_codealpha_offer_letter.png" }
    ]
  },
  {
    title: "Letter of Recommendation",
    issuer: "CodeAlpha",
    date: "Feb 2026",
    image: "/cert_codealpha_lor.png",
    actions: [
      { label: "View Letter", file: "/cert_codealpha_lor.png" }
    ]
  },
  {
    title: "MATLAB Onramp Certificate",
    issuer: "MathWorks",
    date: "Sep 2023",
    image: "/cert_matlab_official.png",
    actions: [
      { label: "View Certificate", file: "/cert_matlab_official.png" }
    ]
  },
  {
    title: "SQL Basics Certificate",
    issuer: "Newton School",
    date: "Mar 2025",
    image: "/cert_newton_sql.png",
    actions: [
      { label: "View Certificate", file: "/cert_newton_sql.png" }
    ]
  }
];

const additionalLearning = [
  {
    title: "10-Day Frontend Web Development Workshop",
    issuer: "Coursevita",
    date: "Sep 2024",
    image: "/cert_coursevita.png"
  },
  {
    title: "DevTown Appreciation Certificate",
    issuer: "DevTown",
    date: "Oct 2023",
    image: "/cert_devtown.png",
    verifyLink: "https://cert.devtown.in/verify/2va0tt"
  },
  {
    title: "Python & Artificial Intelligence Bootcamp",
    issuer: "DevTown / AWS Community Builder",
    date: "Oct 2023",
    image: "/cert_py_ai_bootcamp.png",
    verifyLink: "https://cert.devtown.in/verify/qUjGt"
  },
  {
    title: "PromptVerse Webinar Participation",
    issuer: "VIT-AP IIAIC",
    date: "Sep 2025",
    image: "/cert_promptverse.png"
  }
];

const highlights = [
  "Integrated M.Tech CSE @ VIT-AP",
  "CGPA 8.78",
  "Full Stack Internship Completed",
  "Letter of Recommendation Received",
  "TravelMithra Project",
  "LuxeCart Project",
  "MERN Stack Development",
  "Java + DSA Learning Journey"
];

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);
  const [zoomScale, setZoomScale] = useState(1);

  const openCertViewer = (title, file, verifyLink) => {
    setActiveCert({ title, file, verifyLink });
    setZoomScale(1);
  };

  const closeCertViewer = () => {
    setActiveCert(null);
  };

  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.25, 0.75));

  return (
    <section id="certifications" className="py-24 px-6 max-w-6xl mx-auto relative">
      {/* Spotlight neon effects */}
      <div className="absolute left-10 top-1/4 w-[300px] h-[300px] bg-cyber-pink/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute right-10 bottom-1/4 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-purple mb-2">05 / VERIFICATIONS</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          CREDENTIALS & <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">ACHIEVEMENTS</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Verified Banner Stats */}
      <div className="w-full mb-12 glassmorphism border border-cyber-cyan/30 rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-gradient-to-b from-cyber-cyan to-cyber-purple" />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan">
            <ShieldCheck className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">Verified Credentials</h3>
            <p className="text-xs text-gray-500 font-mono">Academic records, internships, and workshops registry</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-8 justify-center font-mono text-xs text-gray-300">
          <div className="text-center">
            <p className="text-cyber-cyan font-bold text-lg">8+</p>
            <p className="text-[10px] text-gray-500">Certificates</p>
          </div>
          <div className="w-[1px] h-8 bg-white/5 hidden md:block" />
          <div className="text-center">
            <p className="text-cyber-purple font-bold text-lg">1</p>
            <p className="text-[10px] text-gray-500">Internship</p>
          </div>
          <div className="w-[1px] h-8 bg-white/5 hidden md:block" />
          <div className="text-center">
            <p className="text-cyber-pink font-bold text-lg">1</p>
            <p className="text-[10px] text-gray-500">L.O.R</p>
          </div>
          <div className="w-[1px] h-8 bg-white/5 hidden md:block" />
          <div className="text-center">
            <p className="text-cyber-green font-bold text-lg">2</p>
            <p className="text-[10px] text-gray-500">Projects</p>
          </div>
          <div className="w-[1px] h-8 bg-white/5 hidden md:block" />
          <div className="text-center">
            <p className="text-white font-bold text-lg">8.78</p>
            <p className="text-[10px] text-gray-500">CGPA</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Certificates Categories */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* 1. Featured Credentials */}
          <div className="space-y-6">
            <h3 className="text-base font-mono font-bold tracking-wider text-cyber-purple uppercase flex items-center gap-2">
              <Award className="w-4 h-4 text-cyber-purple" />
              1. Featured Credentials
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredCerts.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glassmorphism p-5 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors group"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[9px] font-mono text-cyber-cyan bg-cyber-cyan/10 border border-cyber-cyan/20 px-2 py-0.5 rounded">
                        {cert.issuer}
                      </span>
                      <span className="text-[9px] font-mono text-gray-500">{cert.date}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-4 font-sans group-hover:text-cyber-cyan transition-colors leading-snug">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="flex flex-col gap-2 mt-6 pt-4 border-t border-white/5">
                    {cert.actions.map((act, actIdx) => (
                      <button
                        key={actIdx}
                        onClick={() => openCertViewer(cert.title, act.file, cert.verifyLink)}
                        className="w-full py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-cyber-purple/40 text-[11px] font-mono text-gray-300 hover:text-cyber-purple hover:bg-cyber-purple/5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {act.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 2. Additional Learning */}
          <div className="space-y-6">
            <h3 className="text-base font-mono font-bold tracking-wider text-cyber-cyan uppercase flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyber-cyan" />
              2. Additional Learning
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {additionalLearning.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glassmorphism p-4 rounded-xl border border-white/5 flex items-center justify-between gap-4 hover:border-white/10 transition-colors"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white font-sans leading-snug">
                      {cert.title}
                    </h4>
                    <div className="flex items-center gap-2 text-[9px] font-mono text-gray-500">
                      <span>{cert.issuer}</span>
                      <span>•</span>
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => openCertViewer(cert.title, cert.image, cert.verifyLink)}
                    className="flex-shrink-0 p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-cyan/40 text-gray-400 hover:text-cyber-cyan transition-all cursor-pointer"
                    title="Preview Certificate"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Professional Highlights */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-base font-mono font-bold tracking-wider text-cyber-pink uppercase flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-cyber-pink" />
            3. Highlights
          </h3>

          <div className="glassmorphism p-6 rounded-2xl border border-white/5 space-y-4">
            {highlights.map((hl, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex items-start gap-2.5 text-xs text-gray-300"
              >
                <ShieldCheck className="w-4 h-4 text-cyber-green mt-0.5 flex-shrink-0" />
                <span className="font-mono text-gray-300 font-light">{hl}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Universal Certificate Viewer Modal */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full h-full md:h-auto md:max-h-[92vh] md:max-w-4xl bg-cyber-dark border-0 md:border md:border-white/10 rounded-none md:rounded-3xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.15)]"
            >
              {/* Modal Topbar */}
              <div className="p-4 bg-black/40 border-b border-white/5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate font-sans">{activeCert.title}</h3>
                  <p className="text-[10px] text-gray-500 font-mono">VERIFIED ARCHIVE</p>
                </div>
                
                {/* Control Action Buttons */}
                <div className="flex items-center gap-1.5">
                  {activeCert.file && !activeCert.file.startsWith('fallback') && (
                    <>
                      <button 
                        onClick={handleZoomOut}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={handleZoomIn}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </button>
                      <a 
                        href={activeCert.file}
                        download
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors cursor-pointer"
                        title="Download Certificate"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </>
                  )}

                  {activeCert.verifyLink && (
                    <a 
                      href={activeCert.verifyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/30 rounded-lg text-[10px] font-mono text-cyber-cyan transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      Verify Link
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  <button
                    onClick={closeCertViewer}
                    className="ml-2 px-3 py-2 bg-cyber-pink/15 hover:bg-cyber-pink/25 border border-cyber-pink/30 rounded-lg text-[10px] font-mono text-cyber-pink transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Viewer Content Frame */}
              <div className="flex-1 overflow-auto bg-black/60 p-4 md:p-8 flex items-center justify-center min-h-[60vh]">
                {activeCert.file && !activeCert.file.startsWith('fallback') ? (
                  <div 
                    className="transition-transform duration-200 ease-out origin-center flex justify-center"
                    style={{ transform: `scale(${zoomScale})` }}
                  >
                    <img 
                      src={activeCert.file} 
                      alt={activeCert.title} 
                      className="max-w-full max-h-[70vh] object-contain shadow-2xl rounded-lg border border-white/10"
                    />
                  </div>
                ) : (
                  /* Fallback Dynamic Verification Badge Mockup */
                  <div className="w-full max-w-md border-2 border-dashed border-cyber-cyan/30 p-8 rounded-2xl bg-black/80 text-center space-y-6 relative">
                    <div className="absolute top-2 right-2 w-16 h-16 border-r-2 border-t-2 border-cyber-cyan/10 pointer-events-none" />
                    <div className="absolute bottom-2 left-2 w-16 h-16 border-l-2 border-b-2 border-cyber-cyan/10 pointer-events-none" />
                    
                    <ShieldCheck className="w-16 h-16 text-cyber-cyan mx-auto animate-pulse" />
                    
                    <div>
                      <h4 className="text-xs font-mono tracking-widest text-cyber-purple uppercase font-bold">Credential Registry</h4>
                      <h3 className="text-lg font-black text-white mt-1 uppercase font-sans">Verified Accomplishment</h3>
                    </div>

                    <div className="w-16 h-[1px] bg-cyber-cyan/30 mx-auto" />

                    <div className="space-y-2 text-xs text-gray-300 font-light leading-relaxed">
                      <p>
                        Candidate: <strong className="text-white font-semibold">Bindu Makam</strong>
                      </p>
                      <p>
                        Registry Title: <strong className="text-white font-semibold">{activeCert.title}</strong>
                      </p>
                      <p className="text-gray-400 font-mono text-[10px] pt-4">
                        Verified registration in academic/webinar systems. Verified credentials database matching student enrollment record.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
