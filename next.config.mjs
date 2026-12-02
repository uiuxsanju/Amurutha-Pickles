/** @type {import('next').NextConfig} */
// On GitHub Pages the site lives at /amurutha-pickles. Set BASE_PATH="" for a custom domain or Vercel.
const basePath = process.env.BASE_PATH ?? (process.env.NODE_ENV === 'production' ? '/amurutha-pickles' : '');

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
