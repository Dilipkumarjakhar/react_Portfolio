import { useState } from 'react';
import { ArrowRight, Bot, Code2, GitBranch, Globe, ShieldCheck, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/resumeData';

const FALLBACK_ICONS = {
  'CI/CD Pipelines': GitBranch,
  'LLM APIs (DeepSeek)': Bot,
  'Agent Self-Checks': ShieldCheck,
  'Rule-Based Fallbacks': Workflow,
  'RESTful APIs': Globe,
};

function TechLogo({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = FALLBACK_ICONS[alt] || Code2;
  if (!src || failed) {
    return <FallbackIcon className="w-3.5 h-3.5 shrink-0 text-purple-600" />;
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

const SKILL_LOGOS = {
  'C/C++': `${DEVICON_BASE}/cplusplus/cplusplus-original.svg`,
  'C#': `${DEVICON_BASE}/csharp/csharp-original.svg`,
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  TypeScript: `${DEVICON_BASE}/typescript/typescript-original.svg`,
  'Node.js': `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  'Express.js': `${DEVICON_BASE}/express/express-original.svg`,
  '.NET Core': `${DEVICON_BASE}/dotnetcore/dotnetcore-original.svg`,
  'ASP.NET MVC': `${DEVICON_BASE}/dot-net/dot-net-original.svg`,
  'Entity Framework': `${DEVICON_BASE}/dot-net/dot-net-original.svg`,
  React: `${DEVICON_BASE}/react/react-original.svg`,
  Angular: `${DEVICON_BASE}/angular/angular-original.svg`,
  'Next.js': `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
  HTML5: `${DEVICON_BASE}/html5/html5-original.svg`,
  CSS3: `${DEVICON_BASE}/css3/css3-original.svg`,
  Tailwind: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  MUI: `${DEVICON_BASE}/materialui/materialui-original.svg`,
  'Ant Design': `${DEVICON_BASE}/antdesign/antdesign-original.svg`,
  Bootstrap: `${DEVICON_BASE}/bootstrap/bootstrap-original.svg`,
  'LLM APIs (DeepSeek)':
    'https://registry.npmmirror.com/@lobehub/icons-static-svg/latest/files/icons/deepseek-color.svg',
  Streamlit: `${DEVICON_BASE}/streamlit/streamlit-original.svg`,
  'SQL Server': `${DEVICON_BASE}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  'Oracle (PL/SQL, APEX)': `${DEVICON_BASE}/oracle/oracle-original.svg`,
  MongoDB: `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
  DynamoDB: `${DEVICON_BASE}/dynamodb/dynamodb-original.svg`,
  'AWS (EC2, S3, Lambda, DynamoDB)': 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
  Docker: `${DEVICON_BASE}/docker/docker-original.svg`,
  'EKS/Kubernetes': `${DEVICON_BASE}/kubernetes/kubernetes-original.svg`,
  Jenkins: `${DEVICON_BASE}/jenkins/jenkins-original.svg`,
  Splunk: `${DEVICON_BASE}/splunk/splunk-original-wordmark.svg`,
};

export function SkillsSection({ onNext }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold purple-text-gradient">
            Technical Skills
          </h2>
          <div className="w-10 h-0.5 bg-purple-600 mt-3" />
        </div>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white text-purple-700 font-semibold text-sm shadow-lg shadow-purple-500/15 hover:shadow-purple-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <span>Projects</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl bg-white/85 border border-white p-4 shadow-xl shadow-purple-900/10"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-purple-700 mb-2.5">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => {
                const logoUrl = SKILL_LOGOS[skill];
                return (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-50/90 border border-purple-100 text-slate-700 text-[11px] font-medium"
                  >
                    <TechLogo src={logoUrl} alt={skill} />
                    <span>{skill}</span>
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
