# DecodeX Website — Full Audit & Repair Report

**Audit date:** 13 December 2026  
**Repository:** https://github.com/ahtisham-coder2/itsdecordex  
**Production URL:** https://itsdecordex.vercel.app/

## Scope reviewed

- Homepage and all 15 HTML pages under `pages/`
- Shared navigation/footer partials
- Core JavaScript interactions
- Design tokens, layout and component CSS
- Phone and video datasets
- Mascot asset paths (60 pose files)
- Internal links, page metadata, sitemap and robots file

## Repairs committed

| Area | Finding | Repair |
|---|---|---|
| Global search | Header search control appeared on pages without a search dialog, so it did nothing there. | Search dialog is now created automatically when a page does not include its own markup. |
| Search data | Several simple pages did not load the phone/video datasets. | Added both datasets to the remaining pages so global search has consistent content. |
| Phone Finder | A single selected priority could score below the old hard cutoff and return no phones. Clicking the label could also desynchronise the chip and checkbox state. | Changed chip handling to the checkbox change event and normalised scores against the selected priorities. |
| Mobile navigation | Compare was missing from the mobile menu. | Added Compare to the mobile navigation. |
| Active navigation | Blog article pages did not highlight the Blog item. | Blog navigation now stays active on individual guide pages. |
| Shared page controls | Some pages had no scroll progress or back-to-top control. | Shared partials now add either control when a page does not already contain it. |
| Scroll progress | A page with no scrollable overflow could calculate an invalid percentage. | Added a safe denominator and clamped the progress value. |
| Light-theme components | Several dropdown/search styles referenced outdated CSS variable names and could fall back to dark colours. | Updated them to the current light-theme design tokens. |
| Favourites | Invalid localStorage content could break favourite handling; saved state was not reflected on initial render. | Added safe storage parsing and restored the saved state/ARIA state on load. |
| Contact form | FormSubmit activation/network errors had no clear on-page fallback. | Added a prefilled direct-email fallback that appears when the online service fails. |
| Compare tool | Selecting the same phone twice produced a meaningless comparison; controls lacked accessible names. | Added accessible labels and validation for identical/missing selections. |
| SEO metadata | Inner pages had inconsistent canonical/theme metadata; some title lines contained literal escaped newline text. | Normalised canonical URLs and light-theme metadata, corrected malformed title separators, and standardised missing tab icons. |
| Sitemap | Privacy and Terms pages were omitted. | Added both pages to the sitemap. |
| Privacy copy | The policy claimed a saved theme preference even though the site is intentionally fixed to light mode. | Corrected the wording to describe the actual local favourites storage. |

## Static validation results

- All 60 mascot pose assets are present in the repository.
- All pose image paths used by the website resolve to existing files.
- Internal local links and local script/style/image references checked across the HTML pages: **no missing paths found**.
- CSS custom properties used by the shared styles were checked against the design-token file: **no undefined token names found**.
- Shared JavaScript and the inline scripts in Compare and Reviews passed JavaScript syntax compilation.
- Compare defaults were checked against the phone dataset and both selected phone IDs exist.

## Items that still need owner-side content or external verification

1. **Contact delivery:** the website now handles failure gracefully, but FormSubmit may require one-time email activation. A real delivery test needs to be completed from the owner's inbox; this audit did not send a test message.
2. **Gadgets catalogue:** the page is still intentionally marked as coming soon. Real gadget entries, images, specs and sources are needed before it can become a populated catalogue.
3. **Achievements and Giveaways:** the current cards are clearly marked as demo/structure placeholders. Only verified milestones, active giveaway rules and confirmed winners should be published.
4. **Live visual QA:** static source checks were completed, but the production URL could not be opened by the available browser inspection service. Therefore, real-device rendering, external embeds, and the final Vercel deployment were not independently certified in this audit.

## Recommended final manual checks

- Open the live site on a narrow phone screen and check header/menu, hero mascot, video cards and comparison layout.
- Open search from Home, Compare, Privacy, Terms, Gadgets and an article page.
- In Phone Finder, test each priority by itself, several priorities together, and a low/high budget.
- Compare two different phones, then deliberately choose the same phone twice.
- Submit a contact test only after confirming the FormSubmit activation email.
- Open each video card and confirm the TikTok embed and thumbnail load on the device/network being used.

---
This report distinguishes code repairs from content and third-party checks that cannot be honestly marked complete without real data or an owner-side test.
