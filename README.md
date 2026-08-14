# Morrow

Morrow is an ecommerce storefront, but its real purpose is to serve as a **web architecture experiment**.

The visible product is a restrained catalogue of considered objects. Underneath it, the project explores a more interesting question: how can a modern storefront remain useful while its content systems, delivery strategies, and testing boundaries evolve independently?

This is not an attempt to invent the most elaborate commerce stack. It is an experiment in finding the smallest architecture that still makes future change inexpensive.

## The experiment

The project tests several architectural ideas:

1. **Content should be portable.** Products, site copy, and legal documents begin as explicit JSON structures. They are intentionally shaped like content records rather than embedded in presentation components, making the later move to a headless CMS a change of source—not a rewrite of the interface.

2. **External services should fail gracefully.** The legal pages can load structured entries from Contentful, but retain local content as a fallback. A missing credential, CMS outage, or unfinished migration should not make essential policy pages disappear.

3. **The UI should depend on a content contract, not a vendor.** Components consume application-owned types. Contentful is an adapter at the edge of the system, not a vocabulary spread throughout the rendering layer. This keeps the option to replace, supplement, or bypass the CMS later.

4. **Different tests should answer different questions.** React Testing Library and Vitest verify component behaviour quickly and in isolation. Playwright verifies that a visitor can use the assembled application in a real browser. Neither layer is asked to do the other's job.

5. **A framework choice does not have to dictate every tool.** Next.js owns routing, rendering, and production builds. Vite powers the fast component-test environment through Vitest. The project deliberately treats tools as composable parts rather than mutually exclusive camps.

6. **The migration path is part of the architecture.** Local JSON is not merely placeholder data. It is an executable description of the content model, useful for development, testing, fallback behaviour, and future Contentful migration scripts.

The experiment succeeds if adding Contentful, a commerce engine, localization, preview workflows, or another frontend does not require dismantling what already works.

## Current architecture

```text
Contentful Delivery / Preview API
              │
              ▼
      Content adapter layer ────── Local JSON fallback
              │
              ▼
    Application-owned content types
              │
              ▼
       Next.js App Router UI
              │
       ┌──────┴──────┐
       ▼             ▼
 Vitest + RTL     Playwright
 component tests  browser tests
```

Today, the application includes:

- A responsive product catalogue backed by local JSON
- Category filtering and product presentation components
- Contentful-ready Terms & Conditions and Privacy Policy pages
- Contentful Delivery and Preview API support for legal content
- Automatic local fallback when Contentful is unavailable
- Component tests using Vitest and React Testing Library
- End-to-end tests using Playwright

## Content strategy

Content lives behind deliberate boundaries:

- `data/products.json` contains the current catalogue fixtures.
- `data/site.json` contains brand and homepage content.
- `data/legal-pages.json` is the resilient local source for legal pages.
- `lib/contentful.ts` translates Contentful responses into the application's legal-page model.

The legal content integration expects two Contentful content types:

- `legalPage`: title, slug, eyebrow, introduction, effective date, and ordered section references
- `legalSection`: heading, optional anchor ID, and rich-text body

Keeping the sections as referenced entries makes long policies manageable for editors while preserving an explicit order in the page entry.

## Running the experiment

Node.js 20 or newer is required.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connecting Contentful

Copy the example environment file:

```bash
cp .env.example .env.local
```

Then provide the relevant credentials:

```dotenv
CONTENTFUL_SPACE_ID=
CONTENTFUL_DELIVERY_ACCESS_TOKEN=
CONTENTFUL_ENVIRONMENT=master
```

Draft content can be tested with the preview API:

```dotenv
CONTENTFUL_PREVIEW_ACCESS_TOKEN=
CONTENTFUL_USE_PREVIEW=true
```

These values are server-side secrets and must not use the `NEXT_PUBLIC_` prefix. Without credentials, the app deliberately continues to render the local legal-page data.

## Verification

Run the component suite:

```bash
npm test
```

Run the browser suite:

```bash
npm run test:e2e
```

Create a production build:

```bash
npm run build
```

## What comes next

Likely extensions to the experiment include moving the catalogue into Contentful, adding webhook-driven revalidation, introducing Contentful preview mode, connecting a dedicated commerce backend, and testing whether the same content contracts can support another delivery surface.

The important constraint is that each addition should arrive as a new boundary or adapter. If a service change forces the entire application to learn a new language, the experiment has found an architectural weakness worth studying.
