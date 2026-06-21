import { ExternalLink, Github, Users, Clock } from 'lucide-react';
import { SectionHeader } from './Skills';

const PROJECTS = [
  {
    title: 'Modern Data Center: Architecture & SDN',
    status: 'Completed',
    statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    role: 'Team Lead (6 Students)',
    tags: ['SDN', 'VxLAN', 'BGP', 'OSPF', 'Networking'],
    accent: 'from-emerald-600/20 to-teal-600/10',
    borderAccent: 'border-emerald-500/15',
    description:
      'Led a team to design a resilient Data Center architecture with high availability and network segmentation. Implemented VxLAN overlays, Inter-VLAN routing, and dynamic routing protocols.',
    highlights: [
      'VxLAN overlays & Inter-VLAN routing',
      'BGP & OSPF dynamic routing protocols',
      'SDN centralized traffic management',
      'Network virtualization architecture',
    ],
  },
  {
    title: 'Flow Shop Scheduling Optimization',
    status: 'Ongoing',
    statusColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    role: 'Solo Research',
    tags: ['Python', 'DEAP', 'scikit-learn', 'DQL', 'MAB', 'Meta-heuristics'],
    accent: 'from-blue-600/20 to-cyan-600/10',
    borderAccent: 'border-blue-500/15',
    description:
      'Modeled FSSP as a combinatorial optimization challenge. Built intelligent heuristic selection using ML, DQL, and MAB for adaptive optimization strategies.',
    highlights: [
      'Simulated Annealing & Genetic Algorithms (DEAP)',
      'Random Forest for heuristic selection',
      'Deep Q-Learning (DQL) agent',
      'Multi-Armed Bandit (MAB) adaptation',
    ],
  },
  {
    title: 'Smart City Ecosystem with AR Integration',
    status: 'Ongoing',
    statusColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    role: 'Solo Research',
    tags: ['IoT', 'AR', 'Real-time', 'Urban Data'],
    accent: 'from-violet-600/20 to-blue-600/10',
    borderAccent: 'border-violet-500/15',
    description:
      'Developing an interactive Smart City model combining IoT real-time data with Augmented Reality visualization for immersive urban analytics.',
    highlights: [
      'IoT real-time data streaming',
      'AR visualization of urban metrics',
      'Traffic, energy & pollution monitoring',
      'Immersive 3D environment interface',
    ],
  },
  {
    title: 'HPC with CUDA: Parallel Computing Analysis',
    status: 'Completed',
    statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    role: 'Solo Project',
    tags: ['CUDA', 'C++', 'NVIDIA GPU', 'HPC', 'Parallel Algorithms'],
    accent: 'from-orange-600/20 to-amber-600/10',
    borderAccent: 'border-orange-500/15',
    description:
      'Optimized CUDA kernels for massive parallel data processing on NVIDIA GPUs, studying Shared Memory and Warp Divergence for maximum throughput.',
    highlights: [
      'CUDA kernel optimization',
      'Shared memory utilization studies',
      'Warp divergence analysis',
      'Significant CPU-to-GPU speedups',
    ],
  },
  {
    title: 'IoT Device Control Ecosystem',
    status: 'Completed',
    statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    role: 'Solo Project',
    tags: ['ESP32', 'MQTT', 'Home Assistant', 'Cloud APIs', 'IoT'],
    accent: 'from-teal-600/20 to-emerald-600/10',
    borderAccent: 'border-teal-500/15',
    description:
      'Engineered a full-stack IoT system using ESP32 microcontrollers and MQTT protocol, integrated with Home Assistant and Cloud APIs for smart home automation.',
    highlights: [
      'ESP32 firmware development',
      'MQTT publish/subscribe architecture',
      'Home Assistant integration',
      'Cloud API orchestration',
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow="Selected Projects"
          title="Technical Work"
          subtitle="Research and engineering projects spanning AI, HPC, networking, and embedded systems."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`card-glow group relative rounded-2xl border ${p.borderAccent} bg-gradient-to-br ${p.accent} bg-gray-900/60 p-6 flex flex-col`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${p.statusColor}`}>
                  {p.status === 'Ongoing' ? <Clock size={11} /> : null}
                  {p.status}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Users size={11} />
                  {p.role}
                </span>
              </div>

              <h3 className="font-display font-semibold text-white text-base leading-snug mb-2">
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>

              {/* Highlights */}
              <ul className="space-y-1.5 mb-5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-gray-400">
                    <span className="mt-1 w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs font-mono text-gray-500 bg-white/4 border border-white/6 px-2 py-0.5 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
