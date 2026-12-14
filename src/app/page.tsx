import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Menu from "@/components/Menu";
import Reservation from "@/components/Reservation";
import Reviews from "@/components/Reviews";
import SiteShell from "@/components/SiteShell";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <About />
      <Menu />
      <Journey />
      <Gallery />
      <Reviews />
      <Reservation />
      <Contact />
      <Footer />
    </SiteShell>
  );
}
