export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-midnight px-5 py-10 text-white md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-3xl uppercase tracking-wide">Raider's <span className="text-dinerRed">Diner</span></p>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/45">Burgers • Chicken • Sides • Neon Nights</p>
      </div>
    </footer>
  );
}
