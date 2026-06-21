import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Photo */}
          <div className="shrink-0 anim-fade-up opacity-0">
            <div className="relative">
              {/* Outer ring */}
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-teal-500 opacity-70 blur-sm" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden border-2 border-white/10">
                <img
                  src="/image.png"
                  alt="Oussama Souayeb"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Available badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-1.5 px-3 py-1 bg-gray-900 border border-emerald-500/40 rounded-full text-emerald-400 text-xs font-semibold shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Internship
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6 anim-fade-up opacity-0">
              PFE Research Internship 2025–2026
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 anim-fade-up delay-100 opacity-0">
              <span className="text-white">Oussama </span>
              <span className="text-gradient">Souayeb</span>
            </h1>

            {/* Title */}
            <p className="text-lg text-gray-300 font-medium mb-4 anim-fade-up delay-200 opacity-0">
              4th-Year Engineering Student at{' '}
              <span className="text-blue-400 font-semibold">ESI Alger</span>
            </p>

            {/* Research interests */}
            <p className="max-w-xl text-gray-400 text-sm sm:text-base leading-relaxed mb-8 anim-fade-up delay-300 opacity-0 mx-auto lg:mx-0">
              Passionate about{' '}
              <span className="text-gray-200 font-medium">Machine &amp; Deep Learning</span>,{' '}
              <span className="text-gray-200 font-medium">HPC / CUDA</span>,{' '}
              <span className="text-gray-200 font-medium">Combinatorial Optimization</span>, and{' '}
              <span className="text-gray-200 font-medium">Software-Defined Networking</span>.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 anim-fade-up delay-400 opacity-0">
              <a
                href="#projects"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-blue-900/40 hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center justify-center lg:justify-start gap-3 anim-fade-up delay-500 opacity-0">
              {[
                { icon: <Mail size={17} />, href: 'mailto:lo_souayeb@esi.dz', label: 'Email' },
                { icon: <Phone size={17} />, href: 'tel:+213562161716', label: 'Phone' },
                { icon: <Linkedin size={17} />, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: <Github size={17} />, href: 'https://github.com', label: 'GitHub' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-blue-500/20 border border-white/8 hover:border-blue-500/30 text-gray-400 hover:text-blue-400 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#skills"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 hover:text-gray-300 transition-colors anim-float"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
