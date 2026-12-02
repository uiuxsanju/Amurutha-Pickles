/** @type {import('next').NextConfig} */
// BASE_PATH is the folder the site is served from. The GitHub Pages workflow sets it
// automatically (e.g. /amurutha-pickles). Leave it unset for Vercel, Netlify or a custom domain.
const basePath = (process.env.BASE_PATH || '').replace(/\/$/, '');

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
