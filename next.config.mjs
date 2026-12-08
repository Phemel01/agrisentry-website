// Static export for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is set automatically by the GitHub Actions workflow:
//   - "/agrisentry-website" while the site lives at <user>.github.io/agrisentry-website
//   - "" (empty) once a custom domain such as agrisentry.co.za is connected
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
