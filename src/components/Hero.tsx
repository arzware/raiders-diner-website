import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

function BurgerMark() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[430px] rounded-[3rem] border border-white/10 bg-black/40 p-8 shadow-2xl shadow-black/60">
      <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_30%_30%,rgba(0,167,255,.28),transparent_32%),radial-gradient(circle_at_75%_18%,rgba(255,35,43,.34),transparent_32%)] blur-xl" />
      <motion.div
        animate={{ rotateY: [0, -9, 0, 9, 0], y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="relative flex h-full items-center justify-center [transform-style:preserve-3d]"
      >
        <div className="burger-3d">
          <span className="bun top" />
          <span className="cheese" />
          <span className="patty" />
          <span className="lettuce" />
          <span className="bun bottom" />
        </div>
        <div className="absolute -right-3 bottom-8 rounded-3xl border border-neonBlue/50 bg-neonBlue/15 px-5 py-3 text-sm font-black uppercase tracking-[0.25em] text-neonBlue shadow-neonBlue backdrop-blur">
          Neon Burgers
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="top" className="relative min-h-screen overflow-hidden px-5 pt-32 md:px-8">
      <div className="absolute inset-0 bg-diner-grid bg-[length:44px_44px] opacity-40" />
      <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-dinerRed/25 blur-3xl" />
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-neonBlue/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 pb-24 pt-10 md:grid-cols-[1.04fr_.96fr]">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/7 px-4 py-2 text-sm font-bold uppercase tracking-[0.25em] text-neonBlue">
            <Sparkles className="h-4 w-4" /> Retro neon diner
          </div>
          <h1 className="font-display text-[18vw] uppercase leading-[0.82] tracking-tight text-white sm:text-8xl lg:text-[9.5rem]">
            Raider's
            <span className="block text-dinerRed drop-shadow-[0_0_28px_rgba(255,35,43,.72)]">Diner</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-8 text-white/72 md:text-2xl">
            Big neon energy, stacked burgers, crispy sides, and a late-night rock-n-roll menu built to be remembered.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#menu" className="group inline-flex items-center justify-center gap-3 rounded-full bg-dinerRed px-8 py-4 text-sm font-black uppercase tracking-[0.24em] text-white shadow-neonRed transition hover:-translate-y-1">
              Explore Menu <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#visit" className="inline-flex items-center justify-center rounded-full border border-neonBlue/45 bg-neonBlue/10 px-8 py-4 text-sm font-black uppercase tracking-[0.24em] text-neonBlue shadow-neonBlue transition hover:-translate-y-1">
              Visit Us
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }} className="relative z-10">
          <BurgerMark />
        </motion.div>
      </div>
    </section>
  );
}
