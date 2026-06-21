import { Briefcase, Calendar } from 'lucide-react';
import { SectionHeader } from './Skills';

const EXPERIENCES = [
  {
    role: 'Data Engineer Intern',
    company: 'Ooredoo Algeria',
    sector: 'Telecom',
    duration: '2 months',
    type: 'Internship',
    color: 'text-blue-400',
    dot: 'bg-blue-500',
    ring: 'ring-blue-500/30',
    bullets: [
      'Developed automated ETL pipelines for large-scale telecom network data.',
      'Built interactive Tableau dashboards to support network decision-making and KPI monitoring.',
      'Streamlined data flows to reduce manual processing time significantly.',
    ],
  },
  {
    role: 'Technical Contributor',
    company: 'FilahaTech',
    sector: 'AgriTech',
    duration: '2024',
    type: 'Contribution',
    color: 'text-emerald-400',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-500/30',
    bullets: [
      'Contributed to Cheptel Pro, a national-scale platform for livestock tracking and data centralization.',
      'Collaborated on backend data architecture and centralization systems.',
      'Supported the platform\'s goal of modernizing Algerian agricultural data management.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Where I've Worked"
          subtitle="Hands-on industry experience alongside my engineering studies."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/40 via-gray-700/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="relative sm:pl-16">
                {/* Dot */}
                <div
                  className={`absolute left-3.5 top-6 w-5 h-5 rounded-full ${exp.dot} ring-4 ${exp.ring} bg-gray-950 hidden sm:flex items-center justify-center`}
                >
                  <div className={`w-2 h-2 rounded-full ${exp.dot}`} />
                </div>

                <div className="card-glow bg-gray-900/50 border border-white/5 rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={14} className={exp.color} />
                        <span className={`text-xs font-semibold uppercase tracking-wider ${exp.color}`}>
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-white text-lg">{exp.role}</h3>
                      <p className="text-gray-400 text-sm">
                        {exp.company}{' '}
                        <span className="text-gray-600">— {exp.sector}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-white/4 border border-white/8 px-3 py-1.5 rounded-lg">
                      <Calendar size={12} />
                      {exp.duration}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-gray-400 leading-relaxed">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full ${exp.dot} shrink-0`} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
