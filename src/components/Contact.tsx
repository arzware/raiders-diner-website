import { MapPin, Phone, Camera } from 'lucide-react';

export default function Contact() {
  return (
    <section id="visit" className="bg-cream px-5 py-24 text-midnight md:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border-2 border-midnight bg-white shadow-[12px_12px_0_#050407]">
        <div className="grid lg:grid-cols-[.9fr_1.1fr]">
          <div className="bg-midnight p-8 text-white md:p-12">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-neonBlue">Visit / Order</p>
            <h2 className="mt-4 font-display text-6xl uppercase leading-none md:text-8xl">Pull up hungry.</h2>
            <p className="mt-6 text-lg leading-8 text-white/68">
              A bold burger spot with a glowing diner atmosphere, crispy sides, and a menu made for sharing.
            </p>
            <a href="tel:+96100000000" className="mt-8 inline-flex rounded-full bg-dinerRed px-8 py-4 text-sm font-black uppercase tracking-[0.24em] text-white shadow-neonRed">Call to Order</a>
          </div>
          <div className="grid gap-0 md:grid-cols-3">
            <div className="border-b-2 border-midnight p-8 md:border-b-0 md:border-r-2">
              <MapPin className="h-8 w-8 text-dinerRed" />
              <h3 className="mt-5 font-display text-4xl uppercase">Location</h3>
              <p className="mt-3 text-black/60">123 Main Street<br />Open Daily</p>
            </div>
            <div className="border-b-2 border-midnight p-8 md:border-b-0 md:border-r-2">
              <Phone className="h-8 w-8 text-neonBlue" />
              <h3 className="mt-5 font-display text-4xl uppercase">Phone</h3>
              <p className="mt-3 text-black/60">+961 00 000 000<br />Call to Book</p>
            </div>
            <div className="p-8">
              <Camera className="h-8 w-8 text-dinerRed" />
              <h3 className="mt-5 font-display text-4xl uppercase">Social</h3>
              <p className="mt-3 text-black/60">@raidersdiner<br />Follow the glow</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
