import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { process, projects, services, studio, values } from "@/lib/content";
import { Cta, Eyebrow } from "./ui";
import { ProjectGrid } from "./projects";
import { ProcessMotion, SectionReveal } from "./motion";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <Image src="/images/hero.webp" alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 700px) 130vw, (max-width: 1500px) 96vw, 1480px" />
      </div>
      <div className="frame hero-inner">
        <div className="hero-content">
          <div className="hero-enter"><Eyebrow>Independent Creative Studio</Eyebrow></div>
          <h1 id="hero-title" className="hero-enter">Where<br /><span>Bold Ideas</span><br />Take Shape<span className="hero-period">.</span></h1>
          <p className="hero-description hero-enter">We build distinctive brands and visual experiences that give ambitious businesses a bold identity.</p>
          <div className="hero-actions hero-enter">
            <Cta href="#selected-work" direction="diagonal">Explore Our Work</Cta>
            <Cta href="/contact#inquiry" variant="outline">Start a Project</Cta>
          </div>
        </div>
        <div className="hero-foot">
          <a className="scroll-link" href="#selected-work"><span><ArrowDown size={14} strokeWidth={1.7} /></span> Scroll to explore</a>
        </div>
      </div>
    </section>
  );
}

export function SelectedWork() {
  return (
    <section className="section selected-work frame" id="selected-work" aria-labelledby="work-title">
      <SectionReveal><div className="section-heading heading-with-link">
        <div>
          <Eyebrow>01 / Selected Work</Eyebrow>
          <h2 id="work-title">Ideas made visible.</h2>
        </div>
        <Cta href="/work" variant="text">View All Work</Cta>
      </div></SectionReveal>
      <ProjectGrid />
    </section>
  );
}

export function ServicesAccordion({ firstOpen = false }: { firstOpen?: boolean }) {
  return (
    <div className="service-list">
      {services.map((service, index) => {
        const project = projects.find(({ slug }) => slug === service.related);
        return (
          <details key={service.title} name="services" open={firstOpen && index === 0 ? true : undefined}>
            <summary>
              <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{service.title}</span>
              <span className="service-plus"><Plus size={22} aria-hidden="true" /></span>
            </summary>
            <div className="service-panel">
              <div>
                <p>{service.description}</p>
                {project && <Link href={`/work/${project.slug}`} className="inline-link">{project.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>}
              </div>
              <div>
                <h3>Deliverables</h3>
                <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}

export function ServicesSection() {
  return (
    <section className="section expertise" aria-labelledby="expertise-title">
      <div className="frame expertise-grid">
        <div className="section-heading">
          <Eyebrow>02 / Our Expertise</Eyebrow>
          <h2 id="expertise-title">Creative services.<br />Bold results.</h2>
          <Cta href="/services" variant="text">Explore Services</Cta>
        </div>
        <ServicesAccordion />
      </div>
    </section>
  );
}

export function StudioSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section className={`section studio-section ${standalone ? "studio-section--page" : ""}`} aria-labelledby="studio-title">
      <div className="frame studio-grid">
        <div className="studio-art">
          <Image src="/images/mark.svg" alt="Bold Origin B symbol" width={125} height={122} unoptimized />
        </div>
        <div className="studio-copy">
          <Eyebrow>03 / The Studio</Eyebrow>
          <Heading id="studio-title">Built for<br />bold thinking.</Heading>
          <p>Bold Origin is an independent creative design studio helping businesses find their visual voice. We work across strategy, identity, art direction and digital design to give good ideas a form people remember.</p>
          {standalone && <p>We start by learning what makes your business worth paying attention to. From there, we build a visual language your team can use with confidence, across a single launch or years of growth.</p>}
          <ul className="values">
            {values.map(({ title, detail }) => <li key={title}><strong>{title}</strong>{standalone && <span>{detail}</span>}</li>)}
          </ul>
          {!standalone && <Cta href="/studio" variant="text">Meet the Studio</Cta>}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process-section frame" aria-labelledby="process-title">
      <div className="section-heading"><Eyebrow>Our Process</Eyebrow><h2 id="process-title">From concept to identity.</h2></div>
      <ol className="process-grid">
        {process.map(({ title, detail }, index) => (
          <ProcessMotion key={title} index={index}>
            <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3><p>{detail}</p>
          </ProcessMotion>
        ))}
      </ol>
    </section>
  );
}

export function ContactBanner({ onContact = false }: { onContact?: boolean }) {
  const Heading = onContact ? "h1" : "h2";

  return (
    <section className={`contact-banner ${onContact ? "contact-banner--page" : ""}`} aria-labelledby="contact-title">
      <div className="contact-art" aria-hidden="true"><Image src="/images/hero.webp" alt="" fill sizes="(max-width: 720px) 96vw, 78vw" /></div>
      <div className="frame contact-banner-inner">
        <Eyebrow>Get in Touch</Eyebrow>
        <Heading id="contact-title">Have a bold<br />project in mind?</Heading>
        <p>Let’s create a distinctive identity for your next big idea.</p>
        <div className="contact-actions">
          <Cta href={onContact ? "#inquiry" : "/contact#inquiry"}>Start a Project</Cta>
          <a href={`mailto:${studio.email}`} className="inline-link">{studio.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

