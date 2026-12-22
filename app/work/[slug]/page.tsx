import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "../../components/Contact";
import PageHead from "../../components/PageHead";
import { caseStudies, getProject, nextProject } from "../../lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.name} case study`, description: `${p.name}: ${p.summary}` };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || slug === "getin") notFound();
  const next = nextProject(p.slug);
  const tallOnly = p.figures.length > 0 && p.figures.every((f) => f.tall);
  const wideOnly = p.figures.length > 0 && p.figures.every((f) => !f.tall);
  const figLayout = tallOnly
    ? " case__figs--phones"
    : wideOnly
      ? p.figures.length === 1
        ? " case__figs--single"
        : " case__figs--pair"
      : "";

  return (
    <>
      <PageHead title={p.name} lead={p.summary} />

      <section className="section" aria-label="The case">
        <div className="container">
          <dl className="facts">
            <div>
              <dt>Stage</dt>
              <dd>{p.stage}</dd>
            </div>
            <div>
              <dt>Sector</dt>
              <dd>{p.sector}</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>{p.platforms}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{p.stack}</dd>
            </div>
          </dl>
          {p.figures.length > 0 && (
            <div className={`case__figs case__gap${figLayout}`}>
              {p.figures.map((f, i) => (
                <figure key={f.src} className={`well${f.tall && !tallOnly ? " fig--ticket" : ""}`}>
                  <img src={f.src} width={f.width} height={f.height} alt={f.alt} loading={i === 0 ? "eager" : "lazy"} />
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
          <div className="case__rows case__gap">
            {p.rows.map((r) => (
              <div className="case__row" key={r.heading}>
                <h2>{r.heading}</h2>
                <ul>
                  {r.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="case__next">
            Next:{" "}
            <Link className="link" href={`/work/${next.slug}`}>
              {next.name}
            </Link>
            {", or "}
            <Link className="link" href="/work">
              all work
            </Link>
          </p>
        </div>
      </section>

      <Contact />
    </>
  );
}
