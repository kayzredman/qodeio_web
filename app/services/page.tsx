import type { Metadata } from "next";
import Contact from "../components/Contact";
import PageHead from "../components/PageHead";
import Process from "../components/Process";
import Services from "../components/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web, mobile, custom software, cloud, data and information security, and digital transformation, from QodeIO in Accra.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="Services"
        lead="Web, mobile and custom software, and the cloud, data and security work around them."
      />
      <Services detailed />
      <Process />
      <Contact />
    </>
  );
}
