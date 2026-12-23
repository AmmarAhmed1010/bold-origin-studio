import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { projects } from "@/lib/content";
import { Cta, Eyebrow } from "@/components/ui";
import { LogoSpecimen } from "@/components/logo-specimen";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary, openGraph: { title: project.title, description: project.summary, images: [project.hero.src] } } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return <article className="case-study">
    <header className="frame page-intro">
      <Eyebrow>{project.status} / {project.year}</Eyebrow>
      <h1>{project.title}</h1>
      <p className="page-intro-copy">{project.summary}</p>
    </header>
    <div className="case-hero"><Image src={project.hero.src} alt={project.hero.alt} fill loading="eager" sizes="100vw" /></div>
    <div className="frame">
      <div className="case-details">
        {[
          ["Project overview", project.overview],
          ["Design challenge", project.challenge],
          ["Creative direction", project.direction],
          ["Logo system", project.logo],
        ].map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}
      </div>
      <LogoSpecimen project={project} />
      <section className="case-system">
        <div><Eyebrow>Color palette</Eyebrow><div className="swatches">
          {project.palette.map(({ name, hex }) => <div key={name}><span style={{ backgroundColor: hex }} /><strong>{name}</strong><small>{hex}</small></div>)}
        </div></div>
        <div><Eyebrow>Typography</Eyebrow><p className="type-sample" style={{ fontFamily: project.typography.font }}>Aa</p><h3>{project.typography.name}</h3><p>{project.typography.description}</p></div>
      </section>
      <section className="case-gallery">
        <div className="section-heading"><Eyebrow>Visual applications</Eyebrow><h2>In the world.</h2><p>{project.applications}</p></div>
        {project.gallery.map((image) => <figure key={image.src}><div><Image src={image.src} alt={image.alt} fill sizes="90vw" /></div><figcaption>{image.caption}</figcaption></figure>)}
      </section>
      <div className="next-project"><Eyebrow>Next project</Eyebrow><h2>{next.title}</h2><Cta href={`/work/${next.slug}`} variant="text">View Project</Cta></div>
    </div>
  </article>;
}
