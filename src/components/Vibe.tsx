import { motion } from 'framer-motion';
import { Clock, Flame, Music, Zap } from 'lucide-react';

const moments = [
  { icon: Flame, title: 'Neon storefront', copy: 'Red block letters, blue burger mark, black ceiling glow.' },
  { icon: Music, title: 'Rock-n-roll names', copy: 'Rock n Roll, Vinyl Melt, Jukebox Jam, Pink Cadillac.' },
  { icon: Zap, title: 'Bold plates', copy: 'Crunchy chicken, smoky beef, loaded fries, crispy strips.' },
  { icon: Clock, title: 'Late-night feeling', copy: 'A dark, glowing diner mood made for casual hangouts.' },
];

export default function Vibe() {
  return (
    <section id="vibe" className="relative bg-midnight px-5 py-24 text-white md:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dinerRed to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-neonBlue">The Atmosphere</p>
          <h2 className="mt-4 font-display text-6xl uppercase leading-none md:text-8xl">
            Red glow.
            <span className="block text-dinerRed">Blue bite.</span>
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68">
            Raider's Diner already has a strong visual identity: oversized red signage, a glowing blue burger icon, dark interiors, pendant lights, and a fast-food menu with attitude. The website turns that into a digital neon experience.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {moments.map((moment, index) => {
            const Icon = moment.icon;
            return (
              <motion.article
                key={moment.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur transition hover:border-dinerRed/50 hover:bg-dinerRed/10"
              >
                <Icon className="h-8 w-8 text-dinerRed" />
                <h3 className="mt-5 font-display text-3xl uppercase">{moment.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/62">{moment.copy}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
