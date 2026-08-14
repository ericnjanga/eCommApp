import { afterEach, describe, expect, it, vi } from "vitest";
import { getLegalPage } from "@/lib/contentful";

const originalEnv = { ...process.env };

afterEach(() => {
  process.env = { ...originalEnv };
  vi.restoreAllMocks();
});

describe("getLegalPage", () => {
  it("uses local JSON when Contentful is not configured", async () => {
    delete process.env.CONTENTFUL_SPACE_ID;
    delete process.env.CONTENTFUL_DELIVERY_ACCESS_TOKEN;
    const page = await getLegalPage("privacy");
    expect(page.source).toBe("fallback");
    expect(page.title).toBe("Privacy Policy");
  });

  it("maps a legal page and its ordered section references", async () => {
    process.env.CONTENTFUL_SPACE_ID = "space";
    process.env.CONTENTFUL_DELIVERY_ACCESS_TOKEN = "token";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        items: [{ sys: { id: "page" }, fields: {
          title: "Privacy from Contentful",
          eyebrow: "Your data",
          introduction: "An introduction",
          effectiveDate: "2026-08-14",
          sections: [{ sys: { id: "section-one" } }]
        } }],
        includes: { Entry: [{ sys: { id: "section-one" }, fields: {
          heading: "Information we collect",
          anchorId: "information",
          body: { nodeType: "document", data: {}, content: [] }
        } }] }
      })
    }));

    const page = await getLegalPage("privacy");
    expect(page.source).toBe("contentful");
    expect(page.title).toBe("Privacy from Contentful");
    expect(page.sections[0].anchorId).toBe("information");
  });
});
