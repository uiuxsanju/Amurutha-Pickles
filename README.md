# Amma Avakaya Amrutham

అమ్మ! ఆవకాయ.. అమృతం! – తెలుగింటి పచ్చళ్ళు

Next.js website for Amma Avakaya Amrutham homemade Telugu pickles. Customers browse 22 veg and non-veg pickles, choose ½ kg or 1 kg, and order on WhatsApp (+91 91827 58342), either one item at a time or as a combined cart order.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy (GitHub Pages)
Every push to `main` builds a static export and deploys it with `.github/workflows/deploy.yml`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.
Live at https://uiuxsanju.github.io/amurutha-pickles/

The workflow sets the site folder (`BASE_PATH`) automatically. On Vercel, Netlify or a custom domain nothing needs setting: the site is served from `/`.

## Where things are
- `lib/products.ts` – product list, prices, Telugu names and the WhatsApp number
- `components/` – header, menu cards, cart (saved in the browser) and the WhatsApp order drawer
- `app/page.tsx` – page sections (hero, story, how to order, contact)
- `app/globals.css` – all styling (green and turmeric-yellow brand palette)
- `public/img/` – logo and product photos, named by product id (e.g. `gongura.jpg`). Replace a photo by saving a new image with the same name.
