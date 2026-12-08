# Admin guide: updating the AgriSentry website

You can make every routine update in the browser on GitHub. No coding tools needed.

## How editing works
1. Open the repository on GitHub and go to the file (for example `content/awards.ts`).
2. Click the **pencil icon** (Edit this file).
3. Make the change. Keep the quotation marks, commas and brackets exactly as they are around your text.
4. Click **Commit changes**, write a short note (e.g. "Add Hult Prize source link"), and commit to `main`.
5. Open the **Actions** tab. After about two minutes a green tick means the change is live.

**If you see a red cross:** the build failed, usually because of a missing comma or quotation mark. The live site is not affected; it stays on the last good version. Click the failed run to see which file and line caused it, fix the file, and commit again. To undo a change completely, open the file's **History**, find the last good version, and copy it back.

## The golden rule
Every item has a `status` (or `confirmed`) field:

| Value | What happens |
|---|---|
| `"verified"` / `confirmed: true` | Shown on the live site. |
| `"pending"` / `confirmed: false` | Shown **only** in review mode, with an amber `[CONFIRM BEFORE PUBLISHING]` tag. Hidden once review mode is off. |

Only mark something verified when you have an official source (organiser, university or certificate) or the person concerned has approved it. Targets and plans are never "achieved".

## Review mode
In `content/site.ts`:
```ts
reviewMode: true,   // team review: pending items visible with amber tags, site hidden from search engines
reviewMode: false,  // public: pending items hidden, search engines allowed
```

## Common tasks

### Add or update an award (`content/awards.ts`)
Copy an existing block between `{` and `},` and change the values:
- `name`: official competition name, as the organiser writes it
- `year`, `result` (e.g. `"1st runner-up"`), `organiser`
- `significance`: one sentence on why it matters
- `sources`: at least one link, e.g. `{ label: "Hult Prize post", url: "https://..." }`
- `status`: `"verified"` once you have the source
- `image` (optional): only a photo AgriSentry holds the rights to

**To publish the Hult Prize entry:** add the year and the official link to `sources`, then change `status: "pending"` to `status: "verified"`. Do the same for its entries in `content/milestones.ts` and `content/press.ts`.

The first award in the list is shown as the large featured card on the Awards page.

### Add a milestone (`content/milestones.ts`)
- `stage`: `"achieved"`, `"in-progress"` or `"next"`
- `showOnHome: true` also lists it in "Progress so far" on the home page
- Add `sources` where possible

Update `lastUpdated` in `content/site.ts` whenever awards or milestones change. The Journey and Awards pages show this date.

### Update the team (`content/team.ts`)
- Change `name`, `role`, `bio` as approved by each person.
- **Photo:** upload a square portrait (at least 600×600 px, WebP or JPG, under 300 KB) to `public/images/team/`, then set `photo: "/images/team/phemelo-maile.webp"`.
- **LinkedIn:** `linkedin: "https://www.linkedin.com/in/..."`
- Set `confirmed: true` once the person has approved their title, bio, photo and link.
- Don't mention employers or universities without the person's approval.

### Add press coverage (`content/press.ts`)
- `kind: "press"` for coverage by others (always link to the original), `kind: "update"` for AgriSentry's own news.
- `date` is used for sorting (`"2026-12-08"`); `displayDate` is what readers see.

### Change form questions (`content/forms.ts`)
Edit labels, hints or options. `required: true` makes a question compulsory; `half: true` places it beside the next half-width question on wide screens.

### Contact details (`content/site.ts`)
- `formEndpoint`: the Formspree address (see README)
- `emails`: add addresses only after they are set up and tested; they then appear on the Contact page
- `linkedin`: the company page

### Photos and logo (`content/site.ts`)
- Photos live in `public/images/pilot/` in two sizes: `<name>-480.webp` and `<name>-960.webp` (960 px is the long edge for portrait photos). The `Photo` component picks the right size for each screen.
- The hero photo is set by `heroImage: { name: "hero", alt: "…", caption: "…" }`; change `name` to use another photo.
- The logo files are in `public/brand/`: `agrisentry-logo-web.png` (header), `agrisentry-icon-web.png` (footer and search results), and full-size versions offered as downloads on the News page.
- Photos must not show device internals, wiring, serial numbers or dashboards, and need consent from anyone pictured.
- Before uploading, crop out the device if needed and strip location metadata (most photo apps offer "remove location" on export).

### Replace the share image or favicon
- `public/og-image.png` (1200×630) is the image shown when the site is shared on WhatsApp, LinkedIn and similar apps.
- `public/favicon.svg`, `public/favicon-32.png` and `public/apple-touch-icon.png` are the browser and home-screen icons. They are placeholders until the official logo is supplied.

## Where pages live
| Page | File |
|---|---|
| Home | `app/page.tsx` |
| Our Solution (incl. FAQ) | `app/solution/page.tsx` |
| Who We Serve | `app/who-we-serve/page.tsx` |
| Impact and Vision | `app/impact/page.tsx` |
| Journey | `app/journey/page.tsx` (data in `content/milestones.ts`) |
| Awards | `app/awards/page.tsx` (data in `content/awards.ts`) |
| About | `app/about/page.tsx` |
| Team | `app/team/page.tsx` (data in `content/team.ts`) |
| Partner / Pilot | `app/partner/page.tsx`, `components/PartnerTabs.tsx` (questions in `content/forms.ts`) |
| News and Media | `app/news/page.tsx` (data in `content/press.ts`) |
| Contact | `app/contact/page.tsx` |
| Privacy Policy / Terms | `app/privacy/page.tsx`, `app/terms/page.tsx` |

Wording inside page files sits between the tags, e.g. `<p>Text here</p>`. You can edit it the same way, keeping the tags intact.

Links to the partner forms can open a specific tab: `/partner/#farmers`, `/partner/#organisations`, `/partner/#investors`. These are useful on QR codes for events.
