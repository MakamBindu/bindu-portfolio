import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, RefreshCw, Code2 } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const CodeChefIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3c-1.2 0-2.2.8-2.5 1.8-.7-.2-1.5-.1-2.1.3-.8.5-1.1 1.5-.7 2.4l.2.4-1.2.6C4.8 9 4.3 10.2 4.7 11.4c.3 1.1 1.3 1.8 2.4 1.8h9.8c1.1 0 2.1-.7 2.4-1.8.3-1.2-.2-2.4-1.2-2.9l-1.2-.6.2-.4c.4-.9.1-1.9-.7-2.4-.6-.4-1.4-.5-2.1-.3-.3-1-.9-1.8-2.1-1.8zm-5 12c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2H7z" />
  </svg>
);

const LeetCodeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.61 9.44a1.368 1.368 0 0 0 0 1.956l9.61 9.44a1.374 1.374 0 0 0 1.968 0l1.83-1.8a1.374 1.374 0 0 0 0-1.956L10.37 11.6l5.95-5.83a1.374 1.374 0 0 0 0-1.956l-1.83-1.8A1.374 1.374 0 0 0 13.483 0zm.012 5.097L17.2 8.8l-5.18 5.08-3.7-3.62z" />
  </svg>
);

const HackerRankIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-3H7v3H5V8h2v3h2V8h2v8zm8-4h-4v-1h4v1zm0-3h-4V8h4v1z" />
  </svg>
);

const CodeforcesIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.5 7.5h3v13.5h-3zM10.5 3h3v18h-3zM16.5 10.5h3v10.5h-3z" />
  </svg>
);

const GeeksforGeeksIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.8 14.5c-1.8 0-3.3-1.5-3.3-3.3s1.5-3.3 3.3-3.3c1 0 1.9.4 2.5 1.1l-1.2 1.2c-.3-.4-.8-.6-1.3-.6-.9 0-1.7.8-1.7 1.7 0 .9.8 1.7 1.7 1.7.5 0 1-.2 1.3-.6l1.2 1.2c-.6.7-1.5 1.1-2.5 1.1zm3.8-3.3c0-.9.8-1.7 1.7-1.7.5 0 1 .2 1.3.6l1.2-1.2c-.6-.7-1.5-1.1-2.5-1.1-1.8 0-3.3 1.5-3.3 3.3s1.5 3.3 3.3 3.3c1 0 1.9-.4 2.5-1.1l-1.2-1.2c-.3.4-.8.6-1.3.6-.9 0-1.7-.8-1.7-1.7z" />
  </svg>
);

const DevpostIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 14h-3V8h3c2.2 0 4 1.8 4 4s-1.8 4-4 4z" />
  </svg>
);

const iconMap = {
  Github: GithubIcon,
  github: GithubIcon,
  CodeChef: CodeChefIcon,
  codechef: CodeChefIcon,
  LeetCode: LeetCodeIcon,
  leetcode: LeetCodeIcon,
  HackerRank: HackerRankIcon,
  hackerrank: HackerRankIcon,
  Codeforces: CodeforcesIcon,
  codeforces: CodeforcesIcon,
  GeeksforGeeks: GeeksforGeeksIcon,
  geeksforgeeks: GeeksforGeeksIcon,
  Devpost: DevpostIcon,
  devpost: DevpostIcon
};

export default function DeveloperProfiles() {
  const [profiles, setProfiles] = useState(portfolioConfig.developerProfiles);
  const [syncTime, setSyncTime] = useState('');

  useEffect(() => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSyncTime(now);

    // Fetch live statistics dynamically for GitHub
    const githubUsername = portfolioConfig.socials.githubUsername;
    fetch(`https://api.github.com/users/${githubUsername}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.public_repos !== undefined) {
          setProfiles(prev => prev.map(p => {
            if (p.name.toLowerCase() === 'github') {
              return {
                ...p,
                stats: p.stats.map(s => {
                  if (s.label === 'Public Repos') return { ...s, value: String(data.public_repos) };
                  if (s.label === 'Followers') return { ...s, value: String(data.followers) };
                  return s;
                })
              };
            }
            return p;
          }));
        }
      })
      .catch(() => {
        // Silent catch fallback to defaults
      });
  }, []);

  return (
    <section id="developer-profiles" className="py-20 px-6 max-w-6xl mx-auto relative">
      {/* Background glow overlay */}
      <div className="absolute left-1/4 top-1/4 w-[300px] h-[300px] bg-cyber-pink/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-xs font-mono tracking-widest text-cyber-cyan mb-2">07 / COMPETITIVE</span>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
          DEVELOPER <span className="bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-cyan bg-clip-text text-transparent">PROFILES</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mt-4 rounded-full" />
      </div>

      {/* Sync Status Banner */}
      <div className="flex justify-between items-center mb-8 px-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5 text-cyber-green">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          <span>PROFILE AUTO-SYNC SYSTEM ACTIVE</span>
        </div>
        <div className="text-gray-500 flex items-center gap-1.5">
          <RefreshCw className="w-3 h-3 text-cyber-cyan animate-spin-slow" />
          <span>LAST SYNCED: {syncTime || "June 2026"}</span>
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {profiles.map((profile, idx) => {
          const Icon = iconMap[profile.iconName] || Code2;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glassmorphism p-6 rounded-2xl border ${profile.borderColor} bg-gradient-to-br ${profile.color} flex flex-col justify-between group relative overflow-hidden`}
            >
              {/* Scanline card glow overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]" />
              
              <div>
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-black/40 flex items-center justify-center border border-white/5 ${profile.textColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  {/* Status badge */}
                  <span className={`text-[8px] font-mono px-2 py-0.5 rounded bg-black/50 border border-white/10 ${
                    profile.status === "LIVE DATA" ? "text-cyber-green border-cyber-green/20" : "text-gray-500"
                  }`}>
                    {profile.status === "LIVE DATA" ? "LIVE DATA" : "STANDBY"}
                  </span>
                </div>

                {/* Info */}
                <h3 className="text-base font-bold text-white font-sans">{profile.name}</h3>
                <p className="text-xs font-mono text-gray-400 mt-1 truncate">{profile.username}</p>

                {/* Quick stats list */}
                <div className="mt-6 space-y-2 border-t border-white/5 pt-4">
                  {profile.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-gray-500">{stat.label}:</span>
                      <span className="text-gray-300 font-bold">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button & Tooltip */}
              <div className="mt-6">
                {profile.link !== "#" ? (
                  <a
                    href={profile.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 rounded-xl bg-black/40 hover:bg-white/5 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white text-[10px] font-mono flex items-center justify-center gap-1.5 transition-all group-hover:shadow-[0_0_10px_rgba(255,255,255,0.05)]"
                    title={profile.tooltip}
                  >
                    <span>Launch Profile</span>
                    <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <div className="w-full py-2 rounded-xl bg-black/10 border border-white/5 text-gray-600 text-[10px] font-mono flex items-center justify-center gap-1.5 cursor-not-allowed">
                    <span>Coming Soon</span>
                  </div>
                )}
                
                {profile.status !== "LIVE DATA" && (
                  <span className="text-[7.5px] font-mono text-gray-500 mt-2 block text-center uppercase tracking-wider">
                    {profile.status}
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
