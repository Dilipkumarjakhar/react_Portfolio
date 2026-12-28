import React from "react";
import { CheckCircle2, Briefcase } from "lucide-react";

export default function ProfileSummaryCard() {
    return (
        <div className="relative overflow-hidden rounded-3xl border border-indigo-100/90 bg-gradient-to-br from-[#F7F6FF] via-[#F2F1FE] to-[#ECEAFF] p-6 sm:p-7 shadow-[0_18px_45px_-20px_rgba(79,70,229,0.2)] dark:border-slate-700/70 dark:from-[#131829] dark:via-[#111827] dark:to-[#0F172A]">
            {/* Top Row: Name & Faint Monogram */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="font-display text-4xl font-bold tracking-tight text-[#1E1B4B] dark:text-white">
                        Dilip J.
                    </h2>

                    {/* Social & Email */}
                    <div className="mt-2.5 space-y-1 text-sm text-[#6B7294] dark:text-slate-400">
                        <a
                            href="https://www.linkedin.com/in/dilipkumarjakhar/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-[#4F46E5] dark:hover:text-sky-400 transition-colors"
                        >
                            <span>linkedin.com/in/dilipkumarjakhar</span>
                            <CheckCircle2 className="h-4 w-4 text-[#5B5F97] dark:text-sky-400 shrink-0" />
                        </a>
                        <a
                            href="mailto:jakhardilip10@gmail.com"
                            className="block hover:text-[#4F46E5] dark:hover:text-sky-400 transition-colors"
                        >
                            jakhardilip10@gmail.com
                        </a>
                    </div>
                </div>

                {/* Subtle Watermark Monogram */}
                <span
                    aria-hidden="true"
                    className="select-none font-display text-4xl font-black tracking-tighter text-indigo-300/45 dark:text-indigo-400/20"
                >
                    DJ
                </span>
            </div>

            {/* Details Stack */}
            <div className="relative z-10 mt-7 space-y-5">
                {/* Work Experience */}
                <div>
                    <p className="text-xs font-medium text-[#7C81A3] dark:text-slate-400">
                        Work experience
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                        {/* Overlapping Company Logo Badges */}
                        <div className="flex -space-x-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D71920] text-[10px] font-extrabold tracking-tight text-white ring-2 ring-white shadow-sm dark:ring-slate-900">
                                ADP
                            </div>
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-black text-[#1E1B4B] ring-2 ring-indigo-100 shadow-sm dark:bg-slate-800 dark:text-amber-400 dark:ring-slate-900">
                                V
                            </div>
                        </div>

                        <span className="text-base font-semibold text-[#1E1B4B] dark:text-slate-100">
                            5 YOE
                        </span>
                    </div>
                </div>

                {/* Education */}
                <div>
                    <p className="text-xs font-medium text-[#7C81A3] dark:text-slate-400">
                        Education
                    </p>
                    <p className="mt-1 text-base font-medium text-[#1E1B4B] dark:text-slate-100 truncate">
                        Bachelor of Engineering (B.E. / B.Eng.)...
                    </p>
                </div>

                {/* Work Preferences */}
                <div>
                    <p className="text-xs font-medium text-[#7C81A3] dark:text-slate-400">
                        Work preferences
                    </p>
                    <p className="mt-1 text-base font-medium text-[#1E1B4B] dark:text-slate-100">
                        Software Engineering
                    </p>
                </div>

                {/* Languages */}
                <div>
                    <p className="text-xs font-medium text-[#7C81A3] dark:text-slate-400">
                        Languages
                    </p>
                    <p className="mt-1 text-base font-medium text-[#1E1B4B] dark:text-slate-100">
                        English, Hindi
                    </p>
                </div>
            </div>

            {/* Subtle Decorative Briefcase Watermark in Bottom-Right */}
            <Briefcase
                aria-hidden="true"
                strokeWidth={1.2}
                className="pointer-events-none absolute -bottom-7 -right-6 h-40 w-40 -rotate-12 text-indigo-300/35 dark:text-indigo-400/10"
            />
        </div>
    );
}