import { useEffect, useRef, useState } from 'react';
import { Cpu, Network, Brain, Wrench } from 'lucide-react';

const SKILL_GROUPS = [
  {
    icon: <Brain size={20} />,
    label: 'AI & Optimization',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    bar: 'bg-gradient-to-r from-violet-500 to-purple-400',
    skills: [
      { name: 'Machine Learning', level: 88 },
      { name: 'Deep Learning (PyTorch)', level: 82 },
      { name: 'Meta-heuristics / DEAP', level: 85 },
      { name: 'scikit-learn', level: 86 },
    ],
  },
  {
    icon: <Cpu size={20} />,
    label: 'Systems & HPC',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    bar: 'bg-gradient-to-r from-cyan-500 to-blue-400',
    skills: [
      { name: 'C / C++', level: 84 },
      { name: 'CUDA Parallel Computing', level: 80 },
      { name: 'MPI / Parallel Algorithms', level: 76 },
      { name: 'Linux Internals', level: 72 },
    ],
  },
  {
    icon: <Network size={20} />,
    label: 'Networking',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    skills: [
      { name: 'SDN / VxLAN', level: 86 },
      { name: 'BGP / OSPF', level: 83 },
      { name: 'TCP/IP', level: 90 },
      { name: 'Cisco NetACAD Certified', level: 85 },
    ],
  },
  {
    icon: <Wrench size={20} />,
    label: 'Dev & Tools',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    bar: 'bg-gradient-to-r from-amber-500 to-orange-400',
    skills: [
      { name: 'Python (NumPy / Scikit)', level: 90 },
      { name: 'Docker & Git', level: 82 },
      { name: 'SQL', level: 78 },
      { name: 'AR / IoT', level: 74 },
    ],
  },
];

const TAGS = [
  'Python', 'C++', 'CUDA', 'PyTorch', 'scikit-learn', 'DEAP',
  'Docker', 'Git', 'SQL', 'MPI', 'SDN', 'VxLAN',
  'BGP', 'OSPF', 'ESP32', 'MQTT', 'Linux', 'NumPy',
];

function SkillBar({ name, level, bar, visible }: { name: string; level: number; bar: string; visible: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-gray-300 font-medium">{name}</span>
        <span className="text-gray-500">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${bar} bar-grow`}
          style={{ width: visible ? `${level}%` : '0%', transition: 'width 1.2s cubic-bezier(.4,0,.2,1)' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow="Technical Skills"
          title="What I Work With"
          subtitle="A broad foundation across AI research, systems programming, networking, and modern dev tooling."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className={`card-glow rounded-2xl p-6 bg-gray-900/50 border border-white/5`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-9 h-9 rounded-xl ${group.bg} border ${group.border} flex items-center justify-center ${group.color}`}>
                  {group.icon}
                </div>
                <h3 className="font-display font-semibold text-white text-sm">{group.label}</h3>
              </div>
              <div className="flex flex-col gap-4">
                {group.skills.map((s) => (
                  <SkillBar key={s.name} {...s} bar={group.bar} visible={visible} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tag cloud */}
        <div className="flex flex-wrap gap-2 justify-center">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-mono font-medium text-gray-400 bg-white/4 border border-white/8 rounded-lg hover:border-blue-500/30 hover:text-blue-400 transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-14">
      <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">{title}</h2>
      {subtitle && (
        <p className="max-w-xl mx-auto text-gray-400 text-sm sm:text-base leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
