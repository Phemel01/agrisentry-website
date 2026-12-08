# Pre-launch checklist

Work through this before sharing the site publicly (for example, before a networking event).

## Facts to confirm (from the website brief)
- [ ] Correct public email address(es) set up and tested; add to `content/site.ts` (the deck's `agrisenrty@gmail.com` looks misspelled). Telephone number, if any.
- [ ] Whether `agrisentry.co.za` is controlled, and where its DNS is managed.
- [ ] Founding year vs registration year (`foundedYear`, `foundedConfirmed`).
- [ ] Current pilot status; whether the UCT Garden Centre work may be named publicly (currently not mentioned).
- [ ] Whether the Philippi engagement is current and publishable (currently not mentioned).
- [ ] Hult Prize: exact year and official source URL, then set to verified in awards, milestones and press.
- [ ] EDHE 2026: any result beyond regional-round selection (regional or national outcome), with source.
- [ ] IEEE Region 8 IEEEDuino: certificate, official result, category, date, spelling and event URL.
- [ ] Whether "approximately TRL 5–6" is approved wording (`trl.confirmed`).
- [ ] Whether "15 early customer engagements" is still correct (`customerEngagements.confirmed` and the `discovery` milestone).
- [ ] Team: final titles, bios, LinkedIn URLs, photo consent, and the name order "Mohlomi Mahlomola" vs "Mahlomola Mohlomi".
- [ ] Which garden and event photos AgriSentry owns or may publish.
- [ ] Indicative pricing (not shown on the site). Decide whether to publish it; if so, label it "indicative pilot pricing, subject to validation and final configuration".
- [ ] Privacy policy: Information Officer name and email, retention period, and the security statements; have it reviewed.
- [ ] Website terms reviewed.

## Content and assets
- [ ] Official logo added (`site.logo`), favicon and share image regenerated from it.
- [ ] Hero photo added (`site.heroImage`) with meaningful alt text, or the illustration kept deliberately.
- [ ] Team portraits added; each member has set `confirmed: true`.
- [ ] Founder bio on the News page approved by Phemelo.
- [ ] One-page company profile prepared and approved (optional). Never the full pitch deck or cost breakdown.
- [ ] `lastUpdated` in `content/site.ts` set to today.

## Technical
- [ ] Formspree endpoint added; a test sent from every form on a phone; emails received.
- [ ] Custom domain connected, HTTPS enforced, deployment re-run.
- [ ] `reviewMode: false`; check that no amber tags remain and that pending items have disappeared.
- [ ] Open every page on a phone: navigation menu, forms, tap targets, text size.
- [ ] Run Lighthouse in Chrome DevTools (Performance, Accessibility, Best Practices, SEO) on the home page and the Partner page.
- [ ] Share the link in WhatsApp or LinkedIn's post inspector to check the preview image and title.
- [ ] Submit the sitemap (`/sitemap.xml`) in Google Search Console once on the custom domain.
- [ ] Analytics: none installed. If you add any, put a consent mechanism in place first and update the privacy policy.

## For the event
- [ ] QR code pointing to `/partner/#farmers` or `/partner/#organisations`.
- [ ] Someone checking the enquiry inbox during and after the event.
