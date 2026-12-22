export default function PageHead({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="page-head" aria-labelledby="page-title">
      <div className="container page-head__inner">
        <h1 id="page-title">{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}
