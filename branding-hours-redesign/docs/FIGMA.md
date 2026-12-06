# Branding Hours website redesign: Figma file

Link: https://www.figma.com/design/nNDYtwf661CEUSQWXT7uKb (made 5 Dec 2026, waiting for the owner's approval)

The free (Starter) plan allows only 3 Figma pages, and it also caps MCP tool calls. That cap was reached on 5 Dec 2026.

## Pages

1. **Cover & System**: cover, the content-status note, components, AI hand renders, the logo and the site assets.

2. **Desktop (1440)**: all pages, using 100% of the live site's text.

   - **Home:** includes
     - real client screenshots
     - real tool logos
     - the Results section
     - the 5 real FAQ answers
   - **About:** uses the exact site wording.
   - **Services hub:** all 8 services, with the full descriptions from the site.
   - **Portfolio:** 13 projects with screenshots, including Rangrez (tagged NEW), plus the Results section.
     - Ever Growwl and ZENB are offline, so they show as letter tiles.
   - **Contact**, **FAQ** (10 answers) and **Glossary** (30 terms).
   - **Blog:** the list shows real dates and read times.
   - **3 full article pages:** each has the full text, an "On this page" list, the FAQs and a CTA.
     - Performance marketing
     - Google Ads for small business
     - SEO in 2026
   - **4 region pages (US, UK, Canada, Australia):** the exact per-country copy, with the intro, the 3 reasons, the 8 services with descriptions, 2 FAQs and the CTA.
   - **8 service pages:** each has the hero, What is it, What's included, How we work, Who is this for, FAQ, Related and a CTA with a form.

3. **Mobile · Hero Video**: 6 mobile pages (Home, About, Services, Website Development, Portfolio, Contact), the mobile footer and the hero video storyboard.

## Results section

- The numbers come from the owner's Meta Ads, Zoho CRM and Razorpay dashboard (see `site-text/results.md`).
- The client is not named.

## Coded website (built 5 Dec 2026, instead of more Figma frames)

The owner said to keep the Figma work as it is and do the rest without Figma.

- **Full responsive site:** 23 pages that work at both mobile and desktop size, using 100% of the site text.
- **Output:** `site/out/`. Open `index.html` to view it.
- **Rebuild:** run `node site/build.mjs`.
- **Screenshot checks:** `node site/shoot.mjs <page>` saves to `site/checks/`.
- **Private preview** (only the owner can see it): https://claude.ai/artifact/Y6QJDpGsLrygsCcGHgGiob (slug fbcc5fe2-024d-422c-8a91-e16c7ff57d5a). Nothing is on the live brandinghours.com.

## Not done in Figma (blocked by the Figma call limit; the coded site covers mobile)

- Mobile Portfolio and Home still show the old text cards: no screenshots, no Rangrez, no Results.
  - The ready-made script is `figma-scripts/mobile-update.js`. Run it with use_figma on page `1:5` once calls are available.
- No mobile versions yet of these pages:
  - FAQ, Glossary, Blog and Article
  - the 4 region pages
  - the other 7 service pages
- The cover note (node `14:95`) needs a final status update.

## Decisions still open for the owner

- Keep the AI hand renders, or model the hand in 3D.
- Approve the hero video (`projects/bh-hero-loop/renders/`).
  - Its tile icons are line drawings, not the official Instagram/Hotstar logos.

## Coded site update (6 Dec 2026)

Now in the private preview:

- **Reel-style flick stages on every page.**
  - Engine: `site/src/flick.js` and `site/src/flick.css`.
  - Cut-out hand images: `fhand-*.webp`.
- **8 animated concept scenes** in the service headers.
  - Files: `site/src/scenes.mjs`, `site/src/scenes.css`.
  - Demo: `site/src/scenes-demo.html`. Regenerate it with `node site/make-scenes-demo.mjs`.
- **Accent colour per service:**

  | Service | Accent |
  |---|---|
  | SEO | cyan |
  | Social | coral-pink #FF6B9A |
  | Paid | gold |
  | Web | blue + mint #2EE6C9 |
  | Branding | violet #8B5CF6 |
  | Photography | peach #FF9F6B |
  | OTT | indigo #6366F1 |
  | Influencer | magenta #E14BD8 |

- **Fonts:** Unbounded headlines, one Instrument Serif italic gradient word each.
- **Hero video:** removed from the site. Its files are still in `projects/bh-hero-loop`.

Open questions for the owner:
- Home count section: "Eight services. Count them." with one flick step per service (01-08), as the owner asked on 6 Dec 2026. It replaced the Web Dev 4 steps.
- The counting hand has only a four-finger pose.
- The mock numbers in the scenes are decorative.
- Only tested in Chrome.
