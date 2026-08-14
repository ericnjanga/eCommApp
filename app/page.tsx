import Link from "next/link";
import ProductCatalogue from "@/components/ProductCatalogue";
import site from "@/data/site.json";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1>{site.hero.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="hero-body">{site.hero.body}</p>
          <Link className="primary-link" href="#shop">Explore the collection <span>↗</span></Link>
        </div>
        <div className="hero-image" role="img" aria-label="A calm, considered living space">
          <div className="hero-note"><span>Curated slowly</span><strong>Designed for everyday</strong></div>
        </div>
      </section>
      <ProductCatalogue />
      <section className="manifesto" id="story">
        <p className="eyebrow">Our point of view</p>
        <h2>Less, but <em>better.</em></h2>
        <p className="manifesto-intro">We look for the uncommon in the everyday: honest materials, purposeful forms, and the mark of the person who made them.</p>
        <div className="values">{site.values.map((value) => <article key={value.number}><span>{value.number}</span><h3>{value.title}</h3><p>{value.body}</p></article>)}</div>
      </section>
    </main>
  );
}
