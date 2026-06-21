import { Mail, Phone, Linkedin, Github, MapPin, Send, Download } from 'lucide-react';
import { SectionHeader } from './Skills';

const CONTACT_ITEMS = [
  {
    icon: <Mail size={18} />,
    label: 'Email',
    value: 'lo_souayeb@esi.dz',
    href: 'mailto:lo_souayeb@esi.dz',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: <Phone size={18} />,
    label: 'Phone',
    value: '+213 562 161 716',
    href: 'tel:+213562161716',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: <Linkedin size={18} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/oussama-souayeb',
    href: 'https://linkedin.com',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/20',
  },
  {
    icon: <Github size={18} />,
    label: 'GitHub',
    value: 'github.com/oussama-souayeb',
    href: 'https://github.com',
    color: 'text-gray-300',
    bg: 'bg-white/8',
    border: 'border-white/12',
  },
  {
    icon: <MapPin size={18} />,
    label: 'Location',
    value: 'Algiers, Algeria',
    href: undefined,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/8 to-transparent pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="I'm actively seeking a 6-month PFE research internship for 2025–2026. Reach out for collaborations, opportunities, or just to say hi."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Contact cards */}
          <div className="space-y-4">
            {CONTACT_ITEMS.map((item) => (
              <div key={item.label}>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`card-glow flex items-center gap-4 p-4 bg-gray-900/50 rounded-xl border border-white/5 hover:border-${item.color.split('-')[1]}-500/20 group transition-all duration-200`}
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center ${item.color} shrink-0 group-hover:scale-105 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                      <p className="text-sm text-gray-200 font-medium">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className={`card-glow flex items-center gap-4 p-4 bg-gray-900/50 rounded-xl border border-white/5`}>
                    <div className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center ${item.color} shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                      <p className="text-sm text-gray-200 font-medium">{item.value}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: CTA card */}
          <div className="flex flex-col gap-5">
            <div className="card-glow bg-gradient-to-br from-blue-600/15 to-cyan-600/10 border border-blue-500/20 rounded-2xl p-7 flex-1">
              <h3 className="font-display font-bold text-white text-xl mb-3">
                Open to Research Internships
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                I'm looking for a 6-month PFE research internship starting 2025–2026 in areas such as
                Machine Learning, HPC, Distributed Systems, or SDN. I bring strong engineering fundamentals
                and a proven research mindset.
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:lo_souayeb@esi.dz"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-blue-900/30"
                >
                  <Send size={15} />
                  Send me an Email
                </a>
                <a
                  href="/CV_SOUAYEB_OUSSAMA.pdf"
                  download
                  className="flex items-center justify-center gap-2 w-full py-3 bg-white/6 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Download size={15} />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Research interests card */}
            <div className="card-glow bg-gray-900/50 border border-white/5 rounded-2xl p-6">
              <h4 className="font-display font-semibold text-white text-sm mb-3">Research Interests</h4>
              <div className="flex flex-wrap gap-2">
                {['Machine Learning', 'Deep Learning', 'HPC / CUDA', 'Combinatorial Optimization', 'SDN', 'Cloud Computing'].map((t) => (
                  <span key={t} className="text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-lg font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
