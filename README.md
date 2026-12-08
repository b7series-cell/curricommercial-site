# Curri Commercial website (curricommercial.com)

Astro rebuild of the WordPress/Divi site. Static output, same URLs as WordPress
(trailing slashes on), listings served by IDX Broker.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Structure

```text
src/
  data/site.ts          all business facts, nav, categories, team, cities, IDX widget ids
  layouts/Base.astro    <head>, header, footer; also renders the IDX wrapper markers
  components/           Header, Footer, PageHero, CtaBand, ContactForm, TeamGrid, IdxWidget
  styles/global.css     brand tokens (navy #07407b, blue #2ea3f2) and base styles
  pages/
    index.astro                          /
    properties-for-sale/index.astro      /properties-for-sale/
    properties-for-sale/[category].astro /properties-for-sale/office-properties-for-sale/ ... (11)
    properties-for-lease.astro           /properties-for-lease/
    lots-and-land-for-sale.astro         /lots-and-land-for-sale/
    sales, leasing, other-services       /sales/ /leasing/ /other-services/
    list-with-curri-commercial.astro     /list-with-curri-commercial/
    commercial-property-management.astro /commercial-property-management/
    about-us, our-story, real-estate-advisors
    [agent].astro                        /john-curri/ /gene-artusa/ /david-zima/
    [city]-commercial-real-estate.astro  /melbourne-commercial-real-estate/ ... (19)
    contact-us.astro, blog.astro
    idx-wrapper.astro                    /idx-wrapper/  (IDX Broker global wrapper)
```

## IDX Broker

The live site uses IDX Broker with the WordPress "IMPress for IDX Broker" plugin.
Listing search, results and detail pages live on **listings.curricommercial.com**
(hosted by IDX Broker). That doesn't change with Astro.

1. **Search and detail pages: wrapper.** `/idx-wrapper/` renders our header and
   footer around empty `#idxStart` / `#idxStop` markers. In the IDX Broker
   dashboard, set the global dynamic wrapper URL to
   `https://curricommercial.com/idx-wrapper/` once the new site is live. Header and
   footer links are absolute so they work on the subdomain.
2. **Featured listings on our pages: widgets.** `IdxWidget.astro` embeds IDX
   Broker's own showcase / slideshow / carousel scripts by widget id. The ids in
   `src/data/site.ts` are the ones on the live site today. No API key needed.
3. **Optional later: API.** IDX Broker's API (key from the dashboard) only returns
   the brokerage's own featured listings, not MLS search. It could replace the
   widgets with listing cards rendered at build time in our own design, plus a
   scheduled rebuild. Needs the API key and a check of the MLS display rules.

Not yet replaced: the WordPress plugin's "omnibar" quick search. IDX Broker offers
an omnibar widget in the dashboard that can be embedded the same way.

## Before launch

- Remove `<meta name="robots" content="noindex, nofollow">` in `Base.astro`.
- Forms currently open a mailto. Connect a real backend (IDX Broker leads, the CRM, or a form service).
- Download the logo, team and category photos into `public/` (they're hot-linked or placeholders now).
- Map the land/sale categories still pointing at the generic results page to IDX saved links.
- Migrate the 5 blog posts and the city page copy.
- Decide on the ~95 extra SEO pages (LoopNet/CoStar/Crexi comparisons and "-rw-curri-commercial"
  variants per city) and add 301 redirects for anything not carried over.
