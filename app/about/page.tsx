import type { Metadata } from "next";
import About from "../components/About";
import Contact from "../components/Contact";
import PageHead from "../components/PageHead";

export const metadata: Metadata = {
  title: "About",
  description: "QodeIO is a software studio in Accra, Ghana, building from code to creation since 2016.",
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="About QodeIO"
        lead="We believe in the power of good software to change how businesses and communities work."
      />
      <About withValues />
      <Contact />
    </>
  );
}
