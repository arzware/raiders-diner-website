import { motion } from 'framer-motion';
import { drinks, sides } from '../data/content';

export default function Specials() {
  return (
    <section id="specials" className="relative overflow-hidden bg-[#0d0b0c] px-5 py-24 text-white md:px-8">
      <div className="absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-dinerRed/15 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] border border-dinerRed/30 bg-dinerRed p-8 text-white shadow-neonRed md:p-10"
        >
          <div className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <p className="font-black uppercase tracking-[0.32em] text-white/75">House Special</p>
          <h2 className="mt-5 font-display text-6xl uppercase leading-none md:text-8xl">The Raider's Delight</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/82">
            Crispy fried chicken, crunchy lettuce, pickles and the kind of sauce that started the house favorite.
          </p>
          <div className="mt-10 inline-flex rounded-full bg-midnight px-6 py-3 font-display text-4xl text-neonBlue shadow-neonBlue">7.50$</div>
        </motion.div>
        <div className="grid gap-6">
          <article className="rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur">
            <h3 className="font-display text-5xl uppercase text-neonBlue">Sides</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {sides.map((side) => (
                <div key={side} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-bold text-white/78">{side}</div>
              ))}
            </div>
          </article>
          <article className="rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur">
            <h3 className="font-display text-5xl uppercase text-dinerRed">Drinks</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {drinks.map((drink) => (
                <span key={drink} className="rounded-full border border-neonBlue/30 bg-neonBlue/10 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-neonBlue">{drink}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
