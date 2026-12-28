import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingShapes } from './components/FloatingShapes';
import { ProfileSection } from './components/ProfileSection';
import { AboutSection } from './components/AboutSection';
import { HistorySection } from './components/HistorySection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { useEffect } from 'react';
// import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import ProfileSummaryCard from './components/ProfileSummaryCard';
const NAV_ITEMS = [
  { id: 'profile', label: 'Profile' },
  { id: 'about', label: 'About Me' },
  { id: 'history', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'project', label: 'Project' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('profile');

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);
  return (
    <div className={`relative min-h-screen lg:h-screen lg:overflow-hidden w-full flex items-center justify-center p-3 sm:p-5 lg:p-6 overflow-x-hidden transition-colors duration-300 ${darkMode ? 'bg-[#0F0B1E] text-slate-100' : ''}`}>


      <FloatingShapes />

      {/* Main Frosted Glass Stage */}
      <main className="relative z-10 w-full max-w-6xl glass-stage rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 lg:p-10">
        {/* Top Navigation Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-5 sm:mb-7">
          <button
            onClick={() => setActiveSection('profile')}
            className="font-display font-extrabold text-lg tracking-tight text-slate-900 cursor-pointer"
          >
            Dilip<span className="text-purple-600">.</span>
          </button>

          <nav className="flex flex-wrap items-center gap-4 sm:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`text-sm font-medium transition-colors cursor-pointer relative pb-1 ${isActive ? 'text-purple-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-purple-600 rounded-full"
                    />
                  )}
                </button>
              );
            })}
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-600 text-white hover:bg-purple-700 text-xs font-semibold shadow-md shadow-purple-500/25 transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </nav>
        </header>

        {/* Active Slide Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:h-[520px] flex flex-col justify-center"
          >
            {activeSection === 'profile' && (
              <ProfileSection onNext={() => setActiveSection('about')} />
              // <ProfileSummaryCard onNext={() => setActiveSection('about')} />
            )}
            {activeSection === 'about' && (
              <AboutSection onNext={() => setActiveSection('history')} />
            )}
            {activeSection === 'history' && (
              <HistorySection onNext={() => setActiveSection('skills')} />
            )}
            {activeSection === 'skills' && (
              <SkillsSection onNext={() => setActiveSection('project')} />
            )}
            {activeSection === 'project' && (
              <ProjectsSection onNext={() => setActiveSection('contact')} />
            )}
            {activeSection === 'contact' && <ContactSection />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div >
  );
}
