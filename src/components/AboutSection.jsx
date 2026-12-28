import { ArrowRight, Award, Briefcase, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/resumeData';
import { CheckCircle2 } from "lucide-react";
export function AboutSection({ onNext }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Left: Hello & Bio */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-7 space-y-5"
      >
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold purple-text-gradient">
          Hello,
        </h2>

        <div className="space-y-1.5">
          <p className="text-lg sm:text-xl font-medium text-purple-700">
            My name is {profile.name},
          </p>

          <div className="w-10 h-0.5 bg-purple-500 mt-3" />
        </div>

        <p className="text-slate-600 leading-relaxed text-sm sm:text-base max-w-xl pt-2">
          {profile.summary}
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-purple-100 text-xs font-semibold text-purple-800 shadow-sm">
            React & Angular
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-purple-100 text-xs font-semibold text-purple-800 shadow-sm">
            Node.js & Express.js
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-purple-100 text-xs font-semibold text-purple-800 shadow-sm">
            .NET Core & SQL Server
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-purple-100 text-xs font-semibold text-purple-800 shadow-sm">
            AWS & AI Agents
          </span>
        </div>
      </motion.div>

      {/* Right: Offset Purple Backing Card + Next Slide Pill */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="lg:col-span-5 flex flex-col items-end justify-between gap-8"
      >
        <div className="relative w-full max-w-[360px] mx-auto lg:mx-0">

          <div className="absolute -top-3 -right-3 w-full h-full rounded-3xl purple-card-gradient opacity-90" />

          <div className="relative rounded-3xl bg-slate-900 text-white p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-purple-300 uppercase tracking-wider font-semibold">Current Role</p>
                <p className="font-display font-bold text-base mt-0.5">ADP India, Hyderabad</p>
              </div>
              <Briefcase className="w-5 h-5 text-purple-300" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-3.5">
                <Code2 className="w-4 h-4 text-purple-300 mb-1.5" />
                <p className="text-2xl font-display font-bold">4+</p>
                <p className="text-xs text-slate-300">Years Experience</p>


              </div>


              <div className="rounded-2xl bg-white/10 p-3.5">
                <Award className="w-4 h-4 text-amber-300 mb-1.5" />
                <p className="text-2xl font-display font-bold">9.0</p>
                <p className="text-xs text-slate-300">B.E. CSE GPA</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Recipient of the <span className="text-white font-semibold">Gold Shining Star Award</span> at ADP India (Sep 2025).
            </p>
          </div>
        </div>






        <button
          onClick={onNext}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-purple-700 font-semibold text-sm shadow-lg shadow-purple-500/15 hover:shadow-purple-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span>Experience</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
