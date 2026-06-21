import { GraduationCap, BookOpen, Award } from 'lucide-react';
import { SectionHeader } from './Skills';

const COURSES = [
  'Advanced Networks',
  'Distributed Systems',
  'High-Performance Computing',
  'Meta-heuristics',
  'Machine Learning',
  'Deep Learning',
  'Operating Systems',
  'Algorithmic Complexity',
];

const LANGUAGES = [
  { lang: 'Arabic', level: 'Native', width: '100%', color: 'bg-blue-500' },
  { lang: 'French', level: 'C1 — Advanced (TCF)', width: '88%', color: 'bg-cyan-500' },
  { lang: 'English', level: 'B2 — Fluent', width: '75%', color: 'bg-teal-500' },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Top-tier Algerian engineering institution with a focus on systems, networking, and AI."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main degree */}
          <div className="lg:col-span-2 card-glow bg-gray-900/50 border border-white/5 rounded-2xl p-7">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-lg leading-tight">
                  Ecole Nationale Supérieure d'Informatique (ESI)
                </h3>
                <p className="text-gray-400 text-sm mt-1">Algiers, Algeria</p>
              </div>
              <span className="ml-auto text-xs text-gray-500 bg-white/4 border border-white/8 px-3 py-1.5 rounded-lg whitespace-nowrap">
                2021 — 2026
              </span>
            </div>

            <p className="text-blue-400 font-semibold text-sm mb-1">
              State Engineer Degree in Computer Science
            </p>
            <p className="text-gray-500 text-sm mb-5 italic">Systems Specialization</p>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Top-tier engineering school in Algeria. Strong focus on OS internals, Networking, and Algorithmic Complexity,
              with a hands-on curriculum combining theory and applied systems research.
            </p>

            {/* Courses */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={14} className="text-gray-500" />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {COURSES.map((c) => (
                  <span
                    key={c}
                    className="text-xs text-gray-300 bg-white/5 border border-white/8 px-2.5 py-1 rounded-lg"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Side cards */}
          <div className="flex flex-col gap-5">
            {/* Baccalaureate */}
            <div className="card-glow bg-gray-900/50 border border-white/5 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                  <Award size={18} />
                </div>
                <h3 className="font-display font-semibold text-white text-sm">Baccalaureate</h3>
              </div>
              <p className="text-gray-400 text-sm mb-2">Mathematics — 2021</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-display font-bold text-amber-400">17.90</span>
                <span className="text-gray-600 text-sm">/20</span>
                <span className="ml-2 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                  Honors
                </span>
              </div>
            </div>

            {/* Languages */}
            <div className="card-glow bg-gray-900/50 border border-white/5 rounded-2xl p-6">
              <h3 className="font-display font-semibold text-white text-sm mb-4">Languages</h3>
              <div className="space-y-4">
                {LANGUAGES.map((l) => (
                  <div key={l.lang}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-300 font-medium">{l.lang}</span>
                      <span className="text-gray-500">{l.level}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${l.color} transition-all duration-1000`}
                        style={{ width: l.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="card-glow bg-gray-900/50 border border-white/5 rounded-2xl p-6">
              <h3 className="font-display font-semibold text-white text-sm mb-3">Activities</h3>
              <ul className="space-y-2">
                {['Member, School of AI Algiers', 'Competitive Programming', 'Hackathons'].map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
