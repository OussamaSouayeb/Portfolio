import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-white text-base">
            OS<span className="text-blue-400">.</span>
          </span>
          <span className="text-gray-600 text-sm">Oussama Souayeb</span>
        </div>

        <p className="text-gray-600 text-xs text-center">
          &copy; {new Date().getFullYear()} — ESI Alger, Systems Engineering
        </p>

        <div className="flex items-center gap-3">
          {[
            { icon: <Mail size={15} />, href: 'mailto:lo_souayeb@esi.dz', label: 'Email' },
            { icon: <Linkedin size={15} />, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: <Github size={15} />, href: 'https://github.com', label: 'GitHub' },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/4 hover:bg-blue-500/15 text-gray-500 hover:text-blue-400 transition-colors"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
