import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Vibe from './components/Vibe';
import Specials from './components/Specials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-midnight">
      <Navbar />
      <Hero />
      <Menu />
      <Vibe />
      <Specials />
      <Contact />
      <Footer />
    </main>
  );
}
