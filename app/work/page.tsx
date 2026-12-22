import type { Metadata } from "next";
import Contact from "../components/Contact";
import PageHead from "../components/PageHead";
import ProjectList from "../components/ProjectList";
import { projects } from "../lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Products QodeIO has designed and built, from ticketing and church management to IT operations and travel.",
};

export default function WorkIndex() {
  return (
    <>
      <PageHead
        title="Work"
        lead="Products we have designed and built, each with where it stands today."
      />
      <section className="section section--index" aria-label="Projects">
        <div className="container">
          <ProjectList items={projects} />
        </div>
      </section>
      <Contact />
    </>
  );
}
