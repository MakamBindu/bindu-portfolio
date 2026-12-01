import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Terminal, ShieldAlert, Download, Eye } from 'lucide-react';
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

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error, fallback
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedType, setCopiedType] = useState('');

  const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  const customEndpoint = (
    import.meta.env.VITE_CONTACT_FORM_ENDPOINT ||
    portfolioConfig.socials.contactFormEndpoint ||
    ''
  ).trim();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setErrorMessage('Please enter your full name.');
      setStatus('error');
      return;
    }
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }
    if (!trimmedSubject) {
      setErrorMessage('Please enter a subject for your message.');
      setStatus('error');
      return;
    }
    if (!trimmedMessage) {
      setErrorMessage('Please enter your message before sending.');
      setStatus('error');
      return;
    }

    setErrorMessage('');
    setStatus('sending');

    if (web3formsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
            from_name: `${portfolioConfig.personalInfo.name} Portfolio`,
            replyto: trimmedEmail
          })
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok && data.success) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setStatus('idle'), 6000);
        } else {
          setErrorMessage(data.message || 'Email delivery failed. Please try again or email directly.');
          setStatus('error');
        }
      } catch {
        setErrorMessage('Network error while sending message. Please check your connection and try again.');
        setStatus('error');
      }
      return;
    }

    if (customEndpoint) {
      try {
        const res = await fetch(customEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
            _replyto: trimmedEmail
          })
        });

        if (res.ok) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setStatus('idle'), 6000);
        } else {
          const data = await res.json().catch(() => ({}));
          setErrorMessage(data.error || data.message || 'Email delivery failed. Please try again or email directly.');
          setStatus('error');
        }
      } catch {
        setErrorMessage('Network error while sending message. Please check your connection and try again.');
        setStatus('error');
      }
      return;
    }

    // No email service key/endpoint configured yet — do not simulate success
    setStatus('fallback');
  };

  const handleCopy = (text, type, e) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(''), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto relative">
      {/* Background neon lights */}
      <div className="absolute left-10 top-1/4 w-[300px] h-[300px] bg-cyber-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute right-10 bottom-1/4 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-cyan mb-2">08 / UPLINK</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          SECURE <span className="bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">TRANSMISSION</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Availability Status Cards Grid */}
      <div className="mb-16">
        <h3 className="text-xs font-mono tracking-widest text-cyber-purple mb-6 uppercase font-bold text-center">
          Available For Opportunities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioConfig.personalInfo.availabilityItems.map((card, idx) => {
            const colors = [
              { color: "from-cyber-cyan/20 to-cyber-cyan/5", text: "text-cyber-cyan", border: "border-cyber-cyan/30" },
              { color: "from-cyber-purple/20 to-cyber-purple/5", text: "text-cyber-purple", border: "border-cyber-purple/30" },
              { color: "from-cyber-pink/20 to-cyber-pink/5", text: "text-cyber-pink", border: "border-cyber-pink/30" },
              { color: "from-cyber-green/20 to-cyber-green/5", text: "text-cyber-green", border: "border-cyber-green/30" }
            ];
            const cls = colors[idx % colors.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`glassmorphism p-5 rounded-2xl border ${cls.border} bg-gradient-to-br ${cls.color} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-bold text-white font-sans">{card.title}</h4>
                    <span className={`text-[8px] font-mono font-semibold px-2 py-0.5 rounded bg-black/40 border border-white/10 ${cls.text}`}>
                      {card.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Social Hooks Side */}
        <div className="md:col-span-4 space-y-6">
          <div className="glassmorphism p-6 rounded-2xl border border-white/5">
            <h3 className="text-xs font-mono font-bold tracking-wider text-cyber-purple mb-4 uppercase flex justify-between items-center">
              <span>Uplink Channels</span>
              <span className="text-[9px] text-gray-500 font-light flex items-center gap-0.5 normal-case font-mono">
                📍 {portfolioConfig.personalInfo.location}
              </span>
            </h3>
            <p className="text-[11px] text-gray-400 font-light leading-relaxed mb-6">
              Establish a direct channel through verified social nodes. Response time: {portfolioConfig.personalInfo.responseTime}.
            </p>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="relative group">
                <a
                  href={`mailto:${portfolioConfig.socials.email}`}
                  className="flex items-center justify-between p-3.5 pr-20 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-purple/40 hover:bg-cyber-purple/10 text-gray-300 hover:text-white transition-all cursor-pointer"
                  title="Send Email"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-cyber-purple/10 flex items-center justify-center text-cyber-purple group-hover:scale-110 transition-transform">
                      <Mail className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[10px] font-mono">
                      <div className="text-[8px] text-gray-500">EMAIL</div>
                      <div className="truncate max-w-[100px]">{portfolioConfig.socials.email}</div>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                    Mail <span className="text-xs">→</span>
                  </span>
                </a>
                <button
                  onClick={(e) => handleCopy(portfolioConfig.socials.email, 'email', e)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-black/60 hover:bg-cyber-purple/20 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer text-[8px] font-mono z-10"
                >
                  {copiedType === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* LinkedIn Card */}
              <div className="relative group">
                <a
                  href={portfolioConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 pr-20 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-cyan/40 hover:bg-cyber-cyan/10 text-gray-300 hover:text-white transition-all cursor-pointer"
                  title="View LinkedIn Profile"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-cyber-cyan/10 flex items-center justify-center text-cyber-cyan group-hover:scale-110 transition-transform">
                      <LinkedinIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[10px] font-mono">
                      <div className="text-[8px] text-gray-500">LINKEDIN</div>
                      <div className="truncate max-w-[100px]">{portfolioConfig.socials.linkedinUsername}</div>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                    Open <span className="text-xs">→</span>
                  </span>
                </a>
                <button
                  onClick={(e) => handleCopy(portfolioConfig.socials.linkedin, 'linkedin', e)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-black/60 hover:bg-cyber-cyan/20 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer text-[8px] font-mono z-10"
                >
                  {copiedType === 'linkedin' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* GitHub Card */}
              <div className="relative group">
                <a
                  href={portfolioConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 pr-20 rounded-xl bg-white/5 border border-white/10 hover:border-cyber-pink/40 hover:bg-cyber-pink/10 text-gray-300 hover:text-white transition-all cursor-pointer"
                  title="View GitHub Profile"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-cyber-pink/10 flex items-center justify-center text-cyber-pink group-hover:scale-110 transition-transform">
                      <GithubIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[10px] font-mono">
                      <div className="text-[8px] text-gray-500">GITHUB</div>
                      <div className="truncate max-w-[100px]">{portfolioConfig.socials.githubUsername}</div>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                    Open <span className="text-xs">→</span>
                  </span>
                </a>
                <button
                  onClick={(e) => handleCopy(portfolioConfig.socials.github, 'github', e)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-black/60 hover:bg-cyber-pink/20 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer text-[8px] font-mono z-10"
                >
                  {copiedType === 'github' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* CodeChef Card */}
              <div className="relative group">
                <a
                  href={portfolioConfig.socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 pr-20 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/40 hover:bg-amber-500/10 text-gray-300 hover:text-white transition-all cursor-pointer"
                  title="View CodeChef Profile"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                      <CodeChefIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[10px] font-mono">
                      <div className="text-[8px] text-gray-500">CODECHEF</div>
                      <div className="truncate max-w-[100px]">{portfolioConfig.socials.codechefUsername}</div>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                    Open <span className="text-xs">→</span>
                  </span>
                </a>
                <button
                  onClick={(e) => handleCopy(portfolioConfig.socials.codechef, 'codechef', e)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-black/60 hover:bg-amber-500/20 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer text-[8px] font-mono z-10"
                >
                  {copiedType === 'codechef' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Quick Resume buttons */}
            <div className="mt-6 border-t border-white/5 pt-4 space-y-2">
              <div className="text-[8px] font-mono text-gray-500 text-center mb-1 uppercase tracking-wider">
                Last Updated: {portfolioConfig.personalInfo.lastResumeUpdate}
              </div>
              
              <a
                href={portfolioConfig.socials.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-xs font-mono flex items-center justify-center gap-1.5 hover:bg-cyber-purple/20 transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview Resume
              </a>
              <a
                href={portfolioConfig.socials.resumeUrl}
                download={portfolioConfig.socials.resumeDownloadName}
                className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-mono flex items-center justify-center gap-1.5 hover:bg-white/15 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Console Form Side */}
        <div className="md:col-span-8">
          {/* Availability badge right above the form */}
          <div className="flex flex-wrap items-center gap-2 mb-4 px-4 py-2 rounded-xl bg-cyber-green/10 border border-cyber-green/30 text-cyber-green text-[10px] font-mono tracking-wider w-fit">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-green animate-pulse" />
            <span className="font-extrabold uppercase">{portfolioConfig.personalInfo.availabilityStatus}</span>
            <span className="text-gray-400 font-light">| Internships • Full Stack • Hackathons • Collaboration</span>
          </div>

          <div className="glassmorphism p-6 md:p-8 rounded-2xl border border-white/5 relative overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 font-mono text-[9px] text-gray-500">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
                COMMS_LOG // ENVELOPE_SECURE
              </span>
              <span>STATUS: ONLINE</span>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-xs font-mono text-gray-400 block">
                  Full Name <span className="text-cyber-pink">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  aria-required="true"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  disabled={status === 'sending'}
                  className="w-full bg-black/40 border border-white/10 focus:border-cyber-purple rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:shadow-[0_0_15px_rgba(192,132,252,0.15)] transition-all font-sans disabled:opacity-60"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-xs font-mono text-gray-400 block">
                  Email Address <span className="text-cyber-pink">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  aria-required="true"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@company.com"
                  disabled={status === 'sending'}
                  className="w-full bg-black/40 border border-white/10 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all font-sans disabled:opacity-60"
                />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-xs font-mono text-gray-400 block">
                  Subject <span className="text-cyber-pink">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  list="contact-subject-options"
                  required
                  aria-required="true"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="e.g. Internship Opportunity, Project Collaboration"
                  disabled={status === 'sending'}
                  className="w-full bg-black/40 border border-white/10 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all font-sans disabled:opacity-60"
                />
                <datalist id="contact-subject-options">
                  <option value="Internship Opportunity" />
                  <option value="Project Collaboration" />
                  <option value="Full Stack Role Inquiry" />
                  <option value="General Inquiry" />
                </datalist>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-xs font-mono text-gray-400 block">
                  Message <span className="text-cyber-pink">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  aria-required="true"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell me about your opportunity, project, or collaboration."
                  disabled={status === 'sending'}
                  className="w-full bg-black/40 border border-white/10 focus:border-cyber-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all font-sans resize-none disabled:opacity-60"
                />
              </div>

              {/* Form Actions */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-cyan text-white font-medium flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(192,132,252,0.4)] active:scale-98 transition-all cursor-pointer text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <Terminal className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="w-full py-4 rounded-xl bg-cyber-green/20 border border-cyber-green/40 text-cyber-green text-xs font-mono flex flex-col items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(52,211,153,0.15)] text-center px-4"
                    >
                      <div className="flex items-center gap-1.5 font-bold">
                        <span>✓ Message Delivered</span>
                      </div>
                      <div className="text-[10px] text-gray-300 font-sans mt-0.5">
                        Thank you for reaching out. Your message has been sent to {portfolioConfig.socials.email}.
                      </div>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="w-full p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2"
                    >
                      <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage || 'Unable to send message. Please check your inputs and try again.'}</span>
                    </motion.div>
                  )}

                  {status === 'fallback' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="w-full p-4 rounded-xl bg-amber-500/10 border border-amber-500/35 text-gray-300 text-xs font-mono flex flex-col gap-3 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                    >
                      <div className="flex items-center gap-2 text-amber-400 font-bold">
                        <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                        <span>EMAIL SERVICE NOT CONFIGURED YET</span>
                      </div>
                      <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                        Direct inbox delivery requires configuring <code className="text-cyber-cyan">VITE_WEB3FORMS_ACCESS_KEY</code> or <code className="text-cyber-cyan">VITE_CONTACT_FORM_ENDPOINT</code>. You can still send this message immediately using your email app or copy it below:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => {
                            const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
                            const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
                            window.location.href = `mailto:${portfolioConfig.socials.email}?subject=${subject}&body=${body}`;
                          }}
                          className="py-2 rounded bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/30 text-white font-mono text-[10px] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          Send via Email App
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const fullMsg = `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
                            navigator.clipboard.writeText(fullMsg);
                            setCopiedType('fallback');
                            setTimeout(() => setCopiedType(''), 2000);
                          }}
                          className="py-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-mono text-[10px] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          {copiedType === 'fallback' ? 'Copied!' : 'Copy Message Text'}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="text-[10px] text-gray-400 hover:text-white transition-colors text-center mt-1 underline cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
