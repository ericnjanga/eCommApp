import { BLOCKS, type Document } from "@contentful/rich-text-types";
import fallbackPages from "@/data/legal-pages.json";

export type LegalSection = { title: string; anchorId?: string; body: Document };
export type LegalPageContent = { eyebrow: string; title: string; updated: string; intro: string; sections: LegalSection[]; source: "contentful" | "fallback" };
type Slug = keyof typeof fallbackPages;
type SysLink = { sys?: { id?: string } };
type Entry = { sys: { id: string }; fields: Record<string, unknown> };
type Collection = { items?: Entry[]; includes?: { Entry?: Entry[] } };

function paragraphsToDocument(paragraphs: string[]): Document {
  return { nodeType: BLOCKS.DOCUMENT, data: {}, content: paragraphs.map((value) => ({ nodeType: BLOCKS.PARAGRAPH, data: {}, content: [{ nodeType: "text", value, marks: [], data: {} }] })) };
}

function getFallback(slug: Slug): LegalPageContent {
  const page = fallbackPages[slug];
  return { eyebrow: page.eyebrow, title: page.title, updated: page.updated, intro: page.intro, sections: page.sections.map((section) => ({ title: section.title, anchorId: section.anchorId, body: paragraphsToDocument(section.paragraphs) })), source: "fallback" };
}

function isDocument(value: unknown): value is Document {
  return Boolean(value && typeof value === "object" && (value as Document).nodeType === BLOCKS.DOCUMENT);
}

function mapContentfulPage(collection: Collection): LegalPageContent | null {
  const page = collection.items?.[0];
  if (!page) return null;
  const linkedEntries = new Map((collection.includes?.Entry ?? []).map((entry) => [entry.sys.id, entry]));
  const sectionLinks = Array.isArray(page.fields.sections) ? page.fields.sections as SysLink[] : [];
  const sections = sectionLinks.flatMap((link) => {
    const entry = link.sys?.id ? linkedEntries.get(link.sys.id) : undefined;
    if (!entry || typeof entry.fields.heading !== "string" || !isDocument(entry.fields.body)) return [];
    return [{ title: entry.fields.heading, anchorId: typeof entry.fields.anchorId === "string" ? entry.fields.anchorId : undefined, body: entry.fields.body }];
  });
  if (typeof page.fields.title !== "string" || typeof page.fields.introduction !== "string" || typeof page.fields.effectiveDate !== "string" || sections.length === 0) return null;
  return { eyebrow: typeof page.fields.eyebrow === "string" ? page.fields.eyebrow : "Legal", title: page.fields.title, updated: page.fields.effectiveDate, intro: page.fields.introduction, sections, source: "contentful" };
}

export async function getLegalPage(slug: Slug): Promise<LegalPageContent> {
  const space = process.env.CONTENTFUL_SPACE_ID;
  const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";
  const preview = process.env.CONTENTFUL_USE_PREVIEW === "true";
  const token = preview ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN : process.env.CONTENTFUL_DELIVERY_ACCESS_TOKEN;
  if (!space || !token) return getFallback(slug);

  const host = preview ? "preview.contentful.com" : "cdn.contentful.com";
  const query = new URLSearchParams({ access_token: token, content_type: "legalPage", "fields.slug": slug, include: "2", limit: "1" });
  try {
    const response = await fetch(`https://${host}/spaces/${space}/environments/${environment}/entries?${query}`, preview ? { cache: "no-store" } : { next: { revalidate: 300, tags: [`legal-page:${slug}`] } });
    if (!response.ok) throw new Error(`Contentful request returned ${response.status}`);
    return mapContentfulPage(await response.json() as Collection) ?? getFallback(slug);
  } catch (error) {
    console.warn(`Unable to load ${slug} from Contentful; using local fallback.`, error);
    return getFallback(slug);
  }
}
