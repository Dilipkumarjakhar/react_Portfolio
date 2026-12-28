import { ArrowRight, Sparkles, Terminal, Cloud, Bot } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/resumeData';

export function ProfileSection({ onNext }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      {/* Left: Visual Profile Card */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:col-span-5 flex justify-center"
      >
        <div className="relative w-full max-w-[270px]">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet-500/30 via-purple-400/20 to-fuchsia-400/30 blur-xl" />
          <div className="relative rounded-[2rem] bg-white/80 border border-white p-4 sm:p-5 shadow-xl shadow-purple-900/10">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg shadow-purple-500/20 mb-4 bg-slate-900">
              <img
                src="/profile.jpg"
                alt={profile.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* <div className="space-y-1.5 mb-4"> */}
            {/* <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                4+ Years Experience
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">{profile.name}</h3>
              <p className="text-sm text-slate-600">{profile.location}</p>
            </div> */}
            <div className="space-y-1.5 mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                4+ Years Experience
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">{profile.name}</h3>
              <p className="inline-flex items-center gap-2 text-sm text-slate-600">
                {profile.location}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 36 24"
                  className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0"
                  aria-label="India flag"
                >
                  <rect width="36" height="8" fill="#FF9933" />
                  <rect y="8" width="36" height="8" fill="#FFFFFF" />
                  <rect y="16" width="36" height="8" fill="#138808" />
                  <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="0.8" />
                  <circle cx="18" cy="12" r="0.6" fill="#000080" />
                </svg>
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-200/70">
              <div className="flex flex-col items-center p-2 rounded-xl bg-purple-50/80 text-purple-700">
                <Terminal className="w-4 h-4 mb-1" />
                <span className="text-[11px] font-semibold">MERN / .NET</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-purple-50/80 text-purple-700">
                <Cloud className="w-4 h-4 mb-1" />
                <span className="text-[11px] font-semibold">AWS / K8s</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-purple-50/80 text-purple-700">
                <Bot className="w-4 h-4 mb-1" />
                <span className="text-[11px] font-semibold">AI Agents</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right: Hero Typography */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="lg:col-span-7 space-y-6"
      >
        <div>
          <p className="text-base font-medium text-slate-700 tracking-wide">Creative Portfolio</p>
          <div className="w-10 h-0.5 bg-slate-800 mt-2.5" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight purple-text-gradient">
          Senior Full Stack /
          <br />
          Developer.
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
          {profile.subtitle}
        </p>

        <div className="pt-2 flex items-center gap-6">
          <button
            onClick={onNext}
            className="group inline-flex items-center gap-3 text-purple-700 font-semibold text-base hover:text-purple-900 transition-colors cursor-pointer"
          >
            <span>by {profile.name}</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-md shadow-purple-500/15 group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4 text-purple-700" />
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
