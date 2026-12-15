import Nav from "@/sections/Nav/Nav";
import Hero from "@/sections/Hero/Hero";
import Statement from "@/sections/Statement/Statement";
import Numbers from "@/sections/Numbers/Numbers";
import Stages from "@/sections/Stages/Stages";
import Work from "@/sections/Work/Work";
import Services from "@/sections/Services/Services";
import Brand from "@/sections/Brand/Brand";
import Marquee from "@/sections/Marquee/Marquee";
import FAQ from "@/sections/FAQ/FAQ";
import Contact from "@/sections/Contact/Contact";
import Fab from "@/sections/Fab/Fab";
import Footer from "@/sections/Footer/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Numbers />
        <Stages />
        <Work />
        <Services />
        <Brand />
        <Marquee />
        <FAQ />
        <Contact />
      </main>
      <Fab />
      <Footer />
    </>
  );
}
