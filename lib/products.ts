export type Size = 'h' | 'k';
export type Category = 'veg' | 'nonveg';
export type Product = { id: string; name: string; telugu: string; half: number; kilo: number; cat: Category; cutout?: string };

// Real product photos with a transparent background, shown whole instead of in a round frame.
const CUTOUTS: Record<string, string> = Object.fromEntries(
  ['aavakaya', 'maagaya', 'gongura', 'gongura-pandumirchi', 'cabbage', 'chicken-boneless', 'mutton-boneless', 'prawns', 'fish', 'fish-koramen', 'chicken-bone', 'mutton-bone', 'tomato', 'drumstick', 'cauliflower', 'pandumirchi', 'amla', 'chikkudukaya'].map(
    (id) => [id, `${id}-cut.webp`]
  )
);

export const WHATSAPP_NUMBER = '919182758342';
export const WHATSAPP_DISPLAY = '+91 91827 58342';
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const img = (name: string) => `${BASE}/img/${name}.jpg`;

const veg: [string, string, string][] = [
  ['aavakaya', 'Aavakaya', 'ఆవకాయ'],
  ['maagaya', 'Maagaya', 'మాగాయ'],
  ['amla', 'Amla', 'ఉసిరికాయ'],
  ['lemon', 'Lemon', 'నిమ్మకాయ'],
  ['tomato', 'Tomato', 'టమాటా'],
  ['drumstick', 'Drumstick', 'మునక్కాయ'],
  ['gongura', 'Gongura', 'గోంగూర'],
  ['gongura-pandumirchi', 'Gongura pandumirchi', 'గోంగూర పండుమిర్చి'],
  ['pandumirchi', 'Pandumirchi', 'పండుమిర్చి'],
  ['chinthakaya', 'Chinthakaya', 'చింతకాయ'],
  ['cabbage', 'Cabbage', 'క్యాబేజీ'],
  ['cauliflower', 'Cauliflower', 'కాలీఫ్లవర్'],
  ['vankaya', 'Vankaya', 'వంకాయ'],
  ['chikkudukaya', 'Chikkudukaya', 'చిక్కుడుకాయ'],
];

const nonVeg: [string, string, string, number, number][] = [
  ['chicken-bone', 'Chicken bone', 'చికెన్ (బోన్)', 550, 1100],
  ['chicken-boneless', 'Chicken boneless', 'చికెన్ బోన్‌లెస్', 650, 1300],
  ['mutton-bone', 'Mutton bone', 'మటన్ (బోన్)', 1000, 2000],
  ['mutton-boneless', 'Mutton boneless', 'మటన్ బోన్‌లెస్', 1100, 2200],
  ['mutton-khema', 'Mutton khema', 'మటన్ ఖీమా', 1150, 2300],
  ['prawns', 'Prawns', 'రొయ్యలు', 1000, 2000],
  ['fish-koramen', 'Fish koramen', 'కొరమీను చేప', 900, 1800],
  ['fish', 'Fish', 'చేప', 800, 1600],
];

export const VEG: Product[] = veg.map(([id, name, telugu]) => ({ id, name, telugu, half: 300, kilo: 600, cat: 'veg' }));
export const NON_VEG: Product[] = nonVeg.map(([id, name, telugu, half, kilo]) => ({ id, name, telugu, half, kilo, cat: 'nonveg' }));
export const PRODUCTS = [...VEG, ...NON_VEG];
PRODUCTS.forEach((p) => {
  if (CUTOUTS[p.id]) p.cutout = `${BASE}/img/${CUTOUTS[p.id]}`;
});
export const BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
export const sizeLabel = (s: Size) => (s === 'h' ? '½ kg' : '1 kg');
export const sizeText = (s: Size) => (s === 'h' ? '1/2 kg' : '1 kg');
export const price = (p: Product, s: Size) => (s === 'h' ? p.half : p.kilo);
export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : '');
