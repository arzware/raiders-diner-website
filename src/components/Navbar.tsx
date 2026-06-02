import { motion } from 'framer-motion';
import { Menu as MenuIcon } from 'lucide-react';
import { sections } from '../data/content';

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -26, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-midnight/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-neonBlue text-3xl font-black text-midnight shadow-neonBlue">D</span>
          <span className="font-display text-2xl tracking-wide text-white drop-shadow-[0_0_18px_rgba(255,35,43,.65)]">
            RAIDER'S <span className="text-dinerRed">DINER</span>
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {sections.map((section) => (
            <a key={section} href={`#${section.toLowerCase()}`} className="text-sm font-bold uppercase tracking-[0.28em] text-white/68 transition hover:text-dinerRed">
              {section}
            </a>
          ))}
        </div>
        <a href="#visit" className="hidden rounded-full border border-dinerRed/40 bg-dinerRed px-5 py-2.5 text-sm font-black uppercase tracking-[0.2em] text-white shadow-neonRed transition hover:-translate-y-0.5 md:inline-flex">
          Order Now
        </a>
        <MenuIcon className="h-6 w-6 text-white md:hidden" />
      </nav>
    </motion.header>
  );
}
