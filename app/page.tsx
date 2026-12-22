import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import MoreWork from "./components/MoreWork";
import Process from "./components/Process";
import Services from "./components/Services";
import WorkFeature from "./components/WorkFeature";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WorkFeature />
      <MoreWork />
      <Services />
      <Process />
      <Contact />
    </>
  );
}
