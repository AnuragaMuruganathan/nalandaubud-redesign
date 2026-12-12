import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import ScrollFX from "@/components/ScrollFX";
import { About, Contact, Events, Location, Sattvic, Why } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Why />
        <Facilities />
        <Events />
        <Sattvic />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
      <ScrollFX />
    </>
  );
}
