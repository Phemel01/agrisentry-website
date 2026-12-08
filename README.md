# AgriSentry website

Public website for **AgriSentry (Pty) Ltd**. It is a static Next.js + Tailwind CSS site, hosted free on **GitHub Pages** and published automatically by GitHub Actions every time `main` changes. No Vercel account or server is needed.

- **Edit content:** see [`docs/ADMIN-GUIDE.md`](docs/ADMIN-GUIDE.md). Most changes are one file in `content/`.
- **Before launch:** work through [`docs/PRE-LAUNCH-CHECKLIST.md`](docs/PRE-LAUNCH-CHECKLIST.md).
- **Design system:** colours, type and components are in [`docs/BRAND-TOKENS.md`](docs/BRAND-TOKENS.md).

---

## Put the site live on GitHub Pages (one-time setup)

### 1. Create the repository
1. On GitHub, click **New repository**.
2. Name it `agrisentry-website` (any name works; it becomes part of the address until you add a custom domain).
3. Choose **Public**. GitHub Pages is free for public repositories; a private repository needs a paid GitHub plan.
4. Leave "Add a README" unticked, and click **Create repository**.

### 2. Add the files
**Option A: in the browser (no software needed)**
1. Unzip the project on your computer.
2. In the new repository, click **uploading an existing file**, drag in **everything inside** the project folder (not the folder itself), and click **Commit changes**.
3. Check that `.github/workflows/deploy.yml` arrived. Folders starting with a dot are hidden on Mac (press **Cmd + Shift + .** in Finder to show them) and Windows. If it's missing: **Add file → Create new file**, type `.github/workflows/deploy.yml` as the name, paste in the contents of that file, and commit.

**Option B: with Git**
```bash
cd agrisentry-website
git init -b main
git add .
git commit -m "AgriSentry website"
git remote add origin https://github.com/<your-username>/agrisentry-website.git
git push -u origin main
```

### 3. Turn on GitHub Pages
1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The "Deploy site to GitHub Pages" run takes about two minutes. If it ran before Pages was switched on and failed, click it and choose **Re-run all jobs**.
4. When it shows a green tick, the site is live at `https://<your-username>.github.io/agrisentry-website/`.

From then on, every commit to `main` (including edits made in GitHub's web editor) rebuilds and republishes the site. If a build fails, the previous version stays live.

### 4. Switch on the enquiry forms (Formspree)
GitHub Pages can only serve files, so form submissions go to [Formspree](https://formspree.io), which emails them to you and filters spam.
1. Create a free Formspree account with the team inbox that should receive enquiries, and create a new form.
2. Copy its endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. In `content/site.ts`, paste it into `formEndpoint: ""` and commit.
4. Send a test from each form (farmer, organisation, investor, contact) on your phone, and confirm the email arrives.

Every submission includes `audience` (farmer / organisation / investor / contact) and `source_page`, so you can sort enquiries and see which page they came from. The forms also have a hidden spam trap and reject impossibly fast submissions; Formspree adds its own spam filtering and rate limits on top. Check Formspree's current free-plan limit on monthly submissions.

### 5. Connect a custom domain (e.g. agrisentry.co.za)
1. **Settings → Pages → Custom domain**: enter `agrisentry.co.za` and save.
2. At your DNS provider, add:
   - four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - a **CNAME** record for `www` pointing to `<your-username>.github.io`
3. When GitHub shows the domain as verified, tick **Enforce HTTPS**.
4. Re-run the latest Actions deployment. The workflow picks up the new address automatically, so links, the sitemap and share images all switch to the custom domain.

GitHub's current guide: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>

---

## Working on the code locally (optional)
Requires Node.js 22.
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site written to ./out
```

## Project structure
```
content/        ← site copy and data: site settings, awards, milestones, team, press, form questions
app/            ← one folder per page (page.tsx), plus sitemap.ts and robots.ts
components/     ← shared building blocks: header, footer, cards, forms, icons
public/         ← images, favicon, share image (put approved photos in public/images/)
docs/           ← admin guide, pre-launch checklist, brand tokens
.github/workflows/deploy.yml  ← builds and publishes to GitHub Pages
```

## Notes
- **Review mode.** `reviewMode: true` in `content/site.ts` shows unconfirmed items with an amber `[CONFIRM BEFORE PUBLISHING]` tag and tells search engines not to index the site. Set it to `false` once the checklist is done.
- **No tracking.** The site sets no cookies and loads no analytics or third-party scripts. Fonts are bundled with the site.
- **robots.txt** only takes full effect at the root of a domain, so it starts working once the custom domain is connected. Every page also carries its own robots meta tag.
