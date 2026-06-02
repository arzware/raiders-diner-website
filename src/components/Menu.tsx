import { motion } from 'framer-motion';
import { menuHighlights } from '../data/content';

const card = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function Menu() {
  return (
    <section id="menu" className="relative overflow-hidden bg-cream px-5 py-24 text-midnight md:px-8">
      <div className="absolute left-0 top-0 h-32 w-32 rounded-br-[5rem] bg-dinerRed" />
      <div className="absolute right-0 top-0 h-36 w-52 rounded-bl-[6rem] bg-neonBlue" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-dinerRed">Menu Highlights</p>
            <h2 className="mt-3 font-display text-6xl uppercase leading-none md:text-8xl">Stacked loud.</h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-black/65 md:justify-self-end">
            Pulled from Raider's diner-style menu: bold burgers, crunchy chicken, loaded fries, and names with real personality.
          </p>
        </div>
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.055 } } }}
          initial="show"
          animate="show"
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {menuHighlights.map((item) => (
            <motion.article
              key={item.name}
              variants={card}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotate: -0.5 }}
              className="group relative overflow-hidden rounded-[2rem] border-2 border-midnight bg-white p-6 shadow-[8px_8px_0_#050407] transition"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-dinerRed/10 transition group-hover:bg-dinerRed/20" />
              <span className="rounded-full bg-midnight px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-white">{item.tag}</span>
              <h3 className="mt-6 min-h-20 font-display text-4xl uppercase leading-none text-dinerRed">{item.name}</h3>
              <p className="mt-4 min-h-24 text-sm leading-6 text-black/65">{item.copy}</p>
              <div className="mt-7 flex items-center justify-between border-t-2 border-dashed border-black/20 pt-5">
                <span className="text-sm font-black uppercase tracking-[0.2em]">Raider Pick</span>
                <span className="font-display text-3xl text-neonBlue">{item.price}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
