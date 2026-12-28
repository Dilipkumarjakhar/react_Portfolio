import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Network,
  Trophy,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { awardsAndCerts, education, experiences } from '../data/resumeData';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_LOGOS = {
  'Node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  React: `${DEVICON_BASE}/react/react-original.svg`,
  Angular: `${DEVICON_BASE}/angular/angular-original.svg`,
  '.NET Core': `${DEVICON_BASE}/dotnetcore/dotnetcore-original.svg`,
  'SQL Server': `${DEVICON_BASE}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  MongoDB: `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
  Azure: `${DEVICON_BASE}/azure/azure-original.svg`,
  'Express.js': `${DEVICON_BASE}/express/express-original.svg`,
  AWS: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
  HTML: `${DEVICON_BASE}/html5/html5-original.svg`,
  CSS: `${DEVICON_BASE}/css3/css3-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
};

function TechLogo({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <Code2 className="w-3 h-3 opacity-90 shrink-0" />;
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-3 h-3 object-contain shrink-0"
    />
  );
}

const TABS = [
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'awards', label: 'Awards & Certs', icon: Award },
];

export function HistorySection({ onNext }) {
  const [activeTab, setActiveTab] = useState('experience');
  const [selectedExp, setSelectedExp] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Section Heading & Tabs */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight purple-text-gradient">
            Experience &
            <br />
            Education
          </h2>
          <div className="w-10 h-0.5 bg-purple-600 mt-4" />
        </div>

        <div className="flex flex-wrap lg:flex-col gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${isActive
                    ? 'purple-card-gradient text-white shadow-md shadow-purple-500/25'
                    : 'bg-white/70 text-slate-600 hover:bg-white hover:text-purple-700'
                  }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Vibrant Purple Gradient Card + Projects Button */}
      <div className="lg:col-span-8 flex flex-col items-end gap-5">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full sm:h-[420px] flex flex-col justify-start rounded-3xl purple-card-gradient text-white p-6 sm:p-7 shadow-2xl shadow-purple-600/25"
        >
          {activeTab === 'experience' && (
            <div className="space-y-4">
              {/* Top Row: 3 Highlight KPIs */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5">
                  <p className="font-display font-extrabold text-base sm:text-lg">4+ Years</p>
                  <p className="text-[11px] text-purple-100">Full Stack Experience</p>
                </div>
                <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5">
                  <p className="font-display font-extrabold text-base sm:text-lg truncate">Gold Shining Star</p>
                  <p className="text-[11px] text-purple-100">ADP Award (Sep 2025)</p>
                </div>
                <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5">
                  <p className="font-display font-extrabold text-base sm:text-lg truncate">MERN & .NET</p>
                  <p className="text-[11px] text-purple-100">AWS • SQL • AI Agents</p>
                </div>
              </div>

              {/* Compact Role Switcher */}
              <div className="flex flex-wrap gap-2">
                {experiences.map((exp, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedExp(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${selectedExp === idx
                        ? 'bg-white text-purple-700 shadow-sm'
                        : 'bg-white/15 text-white/90 hover:bg-white/25'
                      }`}
                  >
                    {exp.company.split(',')[0]} • {exp.period.split('–')[0].trim()}
                  </button>
                ))}
              </div>

              {/* Selected Role Card with Tech Stack Tags */}
              <div className="rounded-2xl bg-white/12 backdrop-blur-sm border border-white/15 p-4 space-y-2 min-h-[230px] flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base leading-snug">
                    {experiences[selectedExp].role}
                  </h3>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                    {experiences[selectedExp].period}
                  </span>
                </div>
                <p className="text-xs text-purple-100 font-medium">
                  {experiences[selectedExp].company}
                </p>
                <ul className="space-y-1 text-xs text-white/90 list-disc list-inside">
                  {experiences[selectedExp].highlights.slice(0, 3).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {experiences[selectedExp].tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/25 text-[11px] font-medium text-white/95"
                    >
                      <TechLogo src={TECH_LOGOS[t]} alt={t} />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 rounded-2xl bg-white/15 border border-white/20 p-5 text-center space-y-2">
                <GraduationCap className="w-10 h-10 mx-auto text-white/90" />
                <h3 className="font-display font-bold text-lg leading-snug">{education.institution}</h3>
                <p className="text-xs text-purple-100">{education.period}</p>
                <div className="inline-block px-3 py-1 rounded-full bg-white text-purple-700 font-bold text-xs mt-2">
                  {education.gpa}
                </div>
              </div>
              <div className="sm:col-span-7 space-y-3">
                <h4 className="font-display font-bold text-xl">{education.degree}</h4>
                <p className="text-sm text-white/90 leading-relaxed">{education.description}</p>
                <div className="pt-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-100 mb-2">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => {
                      const CourseIcon = course.includes('Database')
                        ? Database
                        : course.includes('Operating')
                          ? Cpu
                          : course.includes('Network')
                            ? Network
                            : BookOpen;
                      return (
                        <span
                          key={course}
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-medium"
                        >
                          <CourseIcon className="w-3 h-3 shrink-0 opacity-90" />
                          <span>{course}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillGroups.map((group) => (
                <div key={group.category} className="rounded-2xl bg-white/12 border border-white/15 p-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-100 mb-2">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => {
                      const logoUrl = SKILL_LOGOS[skill];
                      return (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-[11px] font-medium"
                        >
                          {logoUrl ? (
                            <img src={logoUrl} alt={skill} className="w-3.5 h-3.5 object-contain" />
                          ) : (
                            <Code2 className="w-3 h-3 shrink-0 opacity-90" />
                          )}
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'awards' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {awardsAndCerts.map((item, idx) => {
                const ItemIcon = item.title.includes('Award') ? Trophy : BadgeCheck;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/12 border border-white/15 p-3.5 flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-2">
                      <ItemIcon className="w-4 h-4 shrink-0 text-amber-300 mt-0.5" />
                      <p className="font-display font-bold text-sm leading-snug">{item.title}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs text-purple-100 mt-2">
                      <span>{item.issuer}</span>
                      <span className="px-2 py-0.5 rounded-full bg-white/20">{item.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-purple-700 font-semibold text-sm shadow-lg shadow-purple-500/15 hover:shadow-purple-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span>Skills</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
