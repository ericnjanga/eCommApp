import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getLegalPage } from "@/lib/contentful";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPage("privacy");
  return { title: `${page.title} — Morrow`, description: page.intro };
}

export default async function PrivacyPage() {
  return <LegalPage {...await getLegalPage("privacy")} />;
}
