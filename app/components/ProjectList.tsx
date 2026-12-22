import Link from "next/link";
import type { Project } from "../lib/work";

export default function ProjectList({ items, headingLevel = 2 }: { items: Project[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="projects">
      {items.map((p) => (
        <li key={p.slug} className="projects__item">
          <H className="projects__name">
            <Link href={`/work/${p.slug}`}>{p.name}</Link>
          </H>
          <p className="projects__summary">{p.summary}</p>
          <dl className="projects__meta">
            <div>
              <dt>Sector</dt>
              <dd>{p.sector}</dd>
            </div>
            <div>
              <dt>Stage</dt>
              <dd>{p.stage}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
