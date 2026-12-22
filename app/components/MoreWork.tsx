import Link from "next/link";
import { caseStudies } from "../lib/work";
import ProjectList from "./ProjectList";

export default function MoreWork() {
  return (
    <section className="section" aria-labelledby="more-work-title">
      <div className="container">
        <div className="section__head">
          <h2 id="more-work-title">More from the studio.</h2>
          <p>
            Help desks, church apps, travel and careers.{" "}
            <Link className="link" href="/work">
              See all work
            </Link>
          </p>
        </div>
        <ProjectList items={caseStudies} headingLevel={3} />
      </div>
    </section>
  );
}
