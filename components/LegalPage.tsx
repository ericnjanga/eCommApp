import Link from "next/link";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS } from "@contentful/rich-text-types";
import type { LegalPageContent } from "@/lib/contentful";

const richTextOptions = {
  renderNode: {
    [BLOCKS.HEADING_3]: (_node: unknown, children: React.ReactNode) => <h3>{children}</h3>
  }
};

export default function LegalPage({ eyebrow, title, updated, intro, sections }: LegalPageContent) {
  const formattedDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated));
  return <main className="legal-page"><aside><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="updated">Last updated {formattedDate}</p><Link href="/">← Back to shop</Link></aside><article><p className="legal-intro">{intro}</p>{sections.map((section, index) => <section id={section.anchorId} key={section.anchorId ?? section.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{section.title}</h2><div className="rich-text">{documentToReactComponents(section.body, richTextOptions)}</div></div></section>)}</article></main>;
}
