import { useState } from 'react';
import { ArrowRight, Code2, ExternalLink } from 'lucide-react';
import { projects } from '../data/resumeData';

function TechLogo({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <Code2 className="w-3.5 h-3.5 opacity-90 shrink-0" />;
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-3.5 h-3.5 object-contain shrink-0"
    />
  );
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_LOGOS = {
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  Streamlit: `${DEVICON_BASE}/streamlit/streamlit-original.svg`,
  React: `${DEVICON_BASE}/react/react-original.svg`,
  'Express.js': `${DEVICON_BASE}/express/express-original.svg`,
  Express: `${DEVICON_BASE}/express/express-original.svg`,
  'Node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  MongoDB: `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
  'Oracle APEX': `${DEVICON_BASE}/oracle/oracle-original.svg`,
  'PL/SQL': `${DEVICON_BASE}/oracle/oracle-original.svg`,
  Flask: `${DEVICON_BASE}/flask/flask-original.svg`,
  Bootstrap: `${DEVICON_BASE}/bootstrap/bootstrap-original.svg`,
  HTML: `${DEVICON_BASE}/html5/html5-original.svg`,
  CSS: `${DEVICON_BASE}/css3/css3-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
};

export function ProjectsSection({ onNext }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const project = projects[selectedIndex];

  return (
    <div className="space-y-5 flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold purple-text-gradient">
            Latest Projects
          </h2>
          <div className="w-10 h-0.5 bg-purple-600 mt-3" />
        </div>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white text-purple-700 font-semibold text-sm shadow-lg shadow-purple-500/15 hover:shadow-purple-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span>Contact</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Project List */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-1.5">
          {projects.map((p, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left px-4 py-2.5 rounded-2xl transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? 'purple-card-gradient text-white shadow-md shadow-purple-500/25'
                    : 'bg-white/75 text-slate-700 hover:bg-white hover:text-purple-700'
                }`}
              >
                <span className="font-display font-bold text-xs sm:text-sm truncate">{p.id}</span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {p.date}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Detail Preview Panel */}
        <div
          className={`lg:col-span-8 rounded-3xl bg-gradient-to-br ${project.gradient} p-6 sm:p-7 text-white shadow-2xl shadow-purple-700/20 lg:h-[345px] flex flex-col justify-between relative overflow-hidden transition-colors duration-300`}
        >
          <div className="absolute -right-14 -top-14 w-52 h-52 rounded-full bg-white/15 blur-3xl pointer-events-none" />

          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold">
                {project.badge === '@Live' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                )}
                {project.badge}
              </span>
              <span className="text-xs font-medium text-white/85">{project.date}</span>
            </div>

            <div className="flex items-center gap-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-purple-700 text-xs font-semibold hover:bg-purple-50 transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold hover:bg-white/30 transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Center: Title, Description & Impact */}
          <div className="space-y-2.5 my-2 relative z-10">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {project.title}
            </h3>
            <p className="text-sm text-white/95 leading-relaxed">{project.description}</p>
            <p className="text-xs font-semibold text-purple-100">{project.impact}</p>
          </div>

          {/* Bottom: Tech Stack Logos */}
          <div className="flex flex-wrap gap-2 relative z-10">
            {project.tech.map((t) => {
              const logoUrl = TECH_LOGOS[t];
              return (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 backdrop-blur-sm text-xs font-medium"
                >
                  <TechLogo src={logoUrl} alt={t} />
                  <span>{t}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
