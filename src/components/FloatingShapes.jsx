import { motion } from 'framer-motion';

export function FloatingShapes() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Ambient soft purple/lavender radial glows */}
      <div className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-purple-400/25 blur-[110px]" />
      <div className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-violet-500/20 blur-[120px]" />
      <div className="absolute -bottom-40 left-1/4 h-[480px] w-[480px] rounded-full bg-fuchsia-400/20 blur-[120px]" />

      {/* Top-left 3D-style iridescent cylinder */}
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [-18, -12, -18] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute top-10 left-10 w-20 h-10 rounded-full bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-300 opacity-80 shadow-lg shadow-purple-500/30 border border-white/60"
      />

      {/* Bottom-left 3D-style hexagon cluster */}
      <motion.svg
        animate={{ y: [0, 12, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 200 200"
        className="hidden lg:block absolute -bottom-12 -left-10 w-64 h-64 opacity-75 drop-shadow-[0_12px_24px_rgba(124,58,237,0.28)]"
      >
        <defs>
          <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <polygon
          points="70,20 115,45 115,95 70,120 25,95 25,45"
          fill="none"
          stroke="url(#hexGrad)"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <polygon
          points="135,65 180,90 180,140 135,165 90,140 90,90"
          fill="none"
          stroke="url(#hexGrad)"
          strokeWidth="12"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Bottom-right 3D-style hexagon accent */}
      <motion.svg
        animate={{ y: [0, -16, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 200 200"
        className="hidden lg:block absolute -bottom-10 -right-10 w-72 h-72 opacity-75 drop-shadow-[0_12px_24px_rgba(124,58,237,0.28)]"
      >
        <defs>
          <linearGradient id="hexGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <polygon
          points="110,30 160,58 160,115 110,143 60,115 60,58"
          fill="none"
          stroke="url(#hexGrad2)"
          strokeWidth="13"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Top-right 3D-style pill */}
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [25, 32, 25] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute top-16 right-12 w-16 h-8 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-300 to-sky-300 opacity-75 shadow-lg shadow-indigo-500/25 border border-white/60"
      />
    </div>
  );
}
