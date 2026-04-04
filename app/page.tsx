import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import Services from "./components/Services";
import CTABanner from "./components/CTABanner";
import Process from "./components/Process";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import ContactCTA from "./components/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <Services />
      <CTABanner />
      <Process />
      <About />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
