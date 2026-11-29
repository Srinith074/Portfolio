import Link from 'next/link';
import { notFound } from 'next/navigation';
import data from '../../../data.json';
import { ProjectArt } from '../../../components/ui';

const slug = (title: string) =>
  title.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '');

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return data.projects.map(p => ({
    slug: slug(p.title)
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug: id } = await params;
  const p = data.projects.find(p => slug(p.title) === id);

  return {
    title: p?.title ?? 'Project',
    description: p?.description
  };
}

export default async function Page({ params }: PageProps) {
  const { slug: id } = await params;
  const p = data.projects.find(p => slug(p.title) === id);

  if (!p) notFound();

  const study = p.caseStudy;
  const index = data.projects.indexOf(p);
  const next = data.projects[(index + 1) % data.projects.length];

  return (
    <article className="section case-study">

      <Link href="/projects">← All projects</Link>

      <p className="kicker">{p.label}</p>

      <h1 className="page-title">
        {p.title}<span>.</span>
      </h1>

      <p className="intro">{p.description}</p>

      <div className="art case-art">
        <ProjectArt kind={p.art} />
        <span>CONCEPT GRAPHIC</span>
      </div>

      <div className="case-grid">

        <div className="space-y-12">

          <section>
            <p className="kicker">01 / OVERVIEW</p>
            <h2>Project overview</h2>
            <p>{p.details}</p>
          </section>

          <section>
            <p className="kicker">02 / PROBLEM</p>
            <h2>The challenge</h2>
            <p>{study.problem}</p>
          </section>

          <section>
            <p className="kicker">03 / SOLUTION</p>
            <h2>The approach</h2>
            <p>{study.solution}</p>
          </section>

          <section>
            <p className="kicker">04 / ARCHITECTURE</p>
            <h2>How it works</h2>

            <div className="mt-6 space-y-2">
              {study.architecture.map((step, i) => (
                <div key={step}>
                  <div className="panel flex items-center gap-4">
                    <span className="kicker">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </div>

                  {i < study.architecture.length - 1 && (
                    <div className="py-2 text-center opacity-50"
                         aria-hidden="true">
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <p className="kicker">05 / FEATURES</p>
            <h2>Key features</h2>

            <ul className="mt-4 list-disc space-y-3 pl-5">
              {study.features.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section>
            <p className="kicker">06 / EVALUATION</p>
            <h2>Results and limitations</h2>

            <div className="panel mt-4">
              <h3>Results</h3>
              <p>{study.results}</p>
            </div>

            <div className="panel mt-4">
              <h3>Limitations</h3>
              <p>{study.limitations}</p>
            </div>
          </section>

          <section>
            <p className="kicker">07 / LEARNING</p>
            <h2>Learning areas</h2>

            <ul className="mt-4 list-disc space-y-3 pl-5">
              {study.learning.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

        </div>

        <aside className="panel self-start lg:sticky lg:top-28">
          <h3>Project information</h3>

          <p>{p.status}</p>

          <div className="tags">
            {p.technologies.map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a className="button"
               href={p.source}
               target="_blank"
               rel="noopener noreferrer">
              Source code ↗
            </a>

            {p.demo && (
              <a className="button"
                 href={p.demo}
                 target="_blank"
                 rel="noopener noreferrer">
                Live demo ↗
              </a>
            )}
          </div>
        </aside>

      </div>

      <section className="mt-20 border-t border-current/10 pt-10">
        <p className="kicker">UP NEXT / PROJECT</p>

        <Link href={`/projects/${slug(next.title)}`}>
          <h2>{next.title} ↗</h2>
        </Link>

        <p>{next.description}</p>
      </section>

    </article>
  );
}