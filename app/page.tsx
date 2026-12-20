import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import ScrollBar from "@/components/ScrollBar";
import { About, Field, Hero, Marquee, Preloader, Process, Products, Reach, Safety, Sectors } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Preloader />
      <Motion />
      <ScrollBar />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Products />
        <Reach />
        <Field />
        <Sectors />
        <Process />
        <Safety />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
