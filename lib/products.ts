export type Size = 'h' | 'k';
export type Category = 'veg' | 'nonveg';
export type Product = {
  id: string;
  name: string;
  telugu: string;
  half: number;
  kilo: number;
  cat: Category;
  desc: string;
};

export const WHATSAPP_NUMBER = '919182758342';
export const WHATSAPP_DISPLAY = '+91 91827 58342';
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const img = (name: string) => `${BASE}/img/${name}.jpg`;

const veg: [string, string, string, string][] = [
  ['aavakaya', 'Aavakaya', 'ఆవకాయ', 'The classic Andhra cut-mango pickle with mustard, red chilli and oil.'],
  ['maagaya', 'Maagaya', 'మాగాయ', 'Peeled, sun-dried mango pieces in a tangy, spiced masala.'],
  ['amla', 'Amla', 'ఉసిరికాయ', 'Gooseberry (usirikaya) pieces pickled with chilli and mustard.'],
  ['lemon', 'Lemon', 'నిమ్మకాయ', 'Juicy lemon pieces matured in salt and spices.'],
  ['tomato', 'Tomato', 'టమాటా', 'Ripe tomatoes slow-cooked into a rich, tangy pickle.'],
  ['drumstick', 'Drumstick', 'మునక్కాయ', 'Tender drumstick pieces in a spicy Andhra masala.'],
  ['gongura', 'Gongura', 'గోంగూర', 'Sour gongura leaves with garlic and red chilli, a Telugu favourite.'],
  ['gongura-pandumirchi', 'Gongura pandumirchi', 'గోంగూర పండుమిర్చి', 'Gongura leaves ground with ripe red chillies.'],
  ['pandumirchi', 'Pandumirchi', 'పండుమిర్చి', 'Ripe red chillies ground with tamarind and spices.'],
  ['chinthakaya', 'Chinthakaya', 'చింతకాయ', 'Raw tamarind pickle with a sharp, tangy bite.'],
  ['cabbage', 'Cabbage', 'క్యాబేజీ', 'Shredded cabbage tossed in a fiery pickle masala.'],
  ['cauliflower', 'Cauliflower', 'కాలీఫ్లవర్', 'Cauliflower florets pickled in spice and oil.'],
  ['vankaya', 'Vankaya', 'వంకాయ', 'Brinjal pickle in a spicy, tangy masala.'],
  ['chikkudukaya', 'Chikkudukaya', 'చిక్కుడుకాయ', 'Flat beans pickled the traditional Andhra way.'],
];

const nonVeg: [string, string, string, number, number, string][] = [
  ['chicken-bone', 'Chicken bone', 'చికెన్ (బోన్)', 550, 1100, 'Bone-in chicken pieces cooked in spice and pickled.'],
  ['chicken-boneless', 'Chicken boneless', 'చికెన్ బోన్‌లెస్', 650, 1300, 'Boneless chicken pickle with red chilli and spices.'],
  ['mutton-bone', 'Mutton bone', 'మటన్ (బోన్)', 1000, 2000, 'Bone-in mutton pieces in a rich, spicy pickle.'],
  ['mutton-boneless', 'Mutton boneless', 'మటన్ బోన్‌లెస్', 1100, 2200, 'Tender boneless mutton pickled in Andhra masala.'],
  ['mutton-khema', 'Mutton khema', 'మటన్ ఖీమా', 1150, 2300, 'Minced mutton slow-cooked into a spicy pickle.'],
  ['prawns', 'Prawns', 'రొయ్యలు', 1000, 2000, 'Prawns pickled with chilli, garlic and curry leaves.'],
  ['fish-koramen', 'Fish koramen', 'కొరమీను చేప', 900, 1800, 'Koramenu (murrel) fish pickle, a coastal Andhra speciality.'],
  ['fish', 'Fish', 'చేప', 800, 1600, 'Fish steaks pickled in a spicy, tangy masala.'],
];

export const VEG: Product[] = veg.map(([id, name, telugu, desc]) => ({ id, name, telugu, desc, half: 300, kilo: 600, cat: 'veg' }));
export const NON_VEG: Product[] = nonVeg.map(([id, name, telugu, half, kilo, desc]) => ({ id, name, telugu, half, kilo, desc, cat: 'nonveg' }));
export const PRODUCTS = [...VEG, ...NON_VEG];
export const BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
export const sizeLabel = (s: Size) => (s === 'h' ? '½ kg' : '1 kg');
export const sizeText = (s: Size) => (s === 'h' ? '1/2 kg' : '1 kg');
export const price = (p: Product, s: Size) => (s === 'h' ? p.half : p.kilo);
export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : '');
export const quickOrder = (p: Product, s: Size, q = 1) =>
  waLink(
    `Hello Amma Avakaya Amrutham! I would like to order:\n${p.name} pickle, ${sizeText(s)} x ${q} = ${rupees(price(p, s) * q)}\n\nPlease confirm availability and delivery.`
  );
export const matches = (p: Product, q: string) => {
  const t = q.trim().toLowerCase();
  if (!t) return true;
  const flat = t.replace(/[-\s]/g, '');
  if (flat === 'veg' || flat === 'vegpickles') return p.cat === 'veg';
  if (flat === 'nonveg' || flat === 'nonvegpickles') return p.cat === 'nonveg';
  return p.name.toLowerCase().includes(t) || p.telugu.includes(q.trim()) || p.desc.toLowerCase().includes(t);
};
