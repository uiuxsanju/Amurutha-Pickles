import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartContext';
import Header from '@/components/Header';
import { Icon, IconSprite } from '@/components/Icons';
import Menu from '@/components/Menu';
import ProductCard from '@/components/ProductCard';
import { BY_ID, NON_VEG, PRODUCTS, VEG, WHATSAPP_DISPLAY, img, rupees, waLink } from '@/lib/products';

const signature = ['aavakaya', 'gongura', 'maagaya', 'gongura-pandumirchi', 'chicken-boneless', 'mutton-boneless', 'prawns', 'fish-koramen'];

const promises = [
  { icon: 'shield', title: 'No preservatives', sub: 'Nothing artificial goes into any jar.' },
  { icon: 'leaf', title: '100% natural', sub: 'Real produce, real spices, salt and oil.' },
  { icon: 'heart', title: 'Homemade with love', sub: 'Made by hand in a home kitchen, the Telugu way.' },
] as const;

const cats = [
  { id: 'veg', name: 'Veg pickles', te: 'శాకాహార పచ్చళ్ళు', img: 'gongura-pandumirchi', items: VEG, desc: 'Aavakaya, Gongura, Maagaya, Pandumirchi and more' },
  { id: 'nonveg', name: 'Non-veg pickles', te: 'మాంసాహార పచ్చళ్ళు', img: 'chicken-boneless', items: NON_VEG, desc: 'Chicken, Mutton, Prawns and Fish pickles' },
];

const minPrice = (list: typeof VEG) => Math.min(...list.map((p) => p.half));

export default function Home() {
  return (
    <CartProvider>
      <IconSprite />
      <Header />

      {/* HERO */}
      <section className="hero band" id="top">
        <div className="hgrid wrap">
          <div className="hcopy">
            <p className="eyebrow">Authentic homemade Telugu pickles</p>
            <h1>Taste of Amma&apos;s kitchen, in every jar</h1>
            <p className="te big">అమ్మ! ఆవకాయ.. అమృతం!</p>
            <p className="lead">
              {PRODUCTS.length} traditional veg and non-veg pickles, made by hand with no preservatives. Pick your
              favourites and order straight on WhatsApp.
            </p>
            <div className="ctas">
              <a className="btn btn-y" href="#shop">Shop now</a>
              <a className="btn btn-ghost" href="#categories">Explore categories</a>
              <a className="btn btn-wa" href={waLink('Hello Amurutha Pickles! I would like to place an order.')} target="_blank" rel="noopener noreferrer">
                <Icon name="wa" />
                Order on WhatsApp
              </a>
            </div>
          </div>
          <div className="collage" aria-hidden="true">
            <div className="c1"><img src={img('hero-pot')} alt="" /></div>
            <div className="c2"><img src={img('hero-bowl')} alt="" /></div>
            <div className="c3"><img src={img('aavakaya')} alt="" /></div>
            <div className="seal"><img src={img('logo')} alt="" /></div>
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <a className="promo band" href="#shop">
        <div className="wrap promo-in">
          <span className="te">తెలుగింటి పచ్చళ్ళు</span>
          <b>Veg pickles from {rupees(minPrice(VEG))} · Non-veg from {rupees(minPrice(NON_VEG))}</b>
          <span className="arrow">Shop now →</span>
        </div>
      </a>

      {/* SIGNATURE */}
      <section className="band" id="signature">
        <div className="wrap">
          <div className="sechead">
            <div>
              <h2>Our signature pickles</h2>
              <p>The classics every Telugu home keeps on the table.</p>
            </div>
            <a className="viewall" href="#shop">View all →</a>
          </div>
          <div className="pgrid">
            {signature.map((id) => (
              <ProductCard key={id} p={BY_ID[id]} tag={id === 'aavakaya' ? 'అమృతం' : undefined} />
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="band soft" id="categories">
        <div className="wrap">
          <div className="sechead">
            <div>
              <h2>Shop our categories</h2>
              <p>Two kinds of pickles, one homemade taste.</p>
            </div>
          </div>
          <div className="cats">
            {cats.map((c) => (
              <a key={c.id} className={`cat-tile ${c.id}`} href={`#${c.id}`}>
                <img src={img(c.img)} alt="" />
                <div>
                  <span className="count">{c.items.length} pickles</span>
                  <h3>{c.name}</h3>
                  <span className="te">{c.te}</span>
                  <p>{c.desc}</p>
                  <span className="from">From {rupees(minPrice(c.items))} / ½ kg</span>
                  <span className="explore">Explore →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FULL SHOP */}
      <Menu />

      {/* ABOUT */}
      <section className="story band" id="about">
        <div className="sgrid wrap">
          <img src={img('hero-bowl')} alt="A bowl of red pickle with dried chillies, garlic and lemon" />
          <div>
            <p className="te">దేశీ రుచులు.. ఇంటి వంటలు</p>
            <h2>Rich in taste, made with love</h2>
            <p>
              Every jar is made the traditional Telugu way, in a home kitchen, with the same recipes our families have
              trusted for generations. Nothing artificial goes in: just good produce, spice, salt and oil.
            </p>
            <div className="feat">
              {promises.map((p) => (
                <div key={p.icon}>
                  <Icon name={p.icon} className="" />
                  <b>{p.title}</b>
                  <span>{p.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HELP */}
      <section className="band" id="contact">
        <div className="wrap help">
          <div>
            <h2>Need help with your order?</h2>
            <p>Ask us about sizes, delivery or a bulk order. We reply on WhatsApp.</p>
            <div className="phone">{WHATSAPP_DISPLAY}</div>
          </div>
          <a className="btn btn-wa" href={waLink('Hello Amurutha Pickles! I have a question about my order.')} target="_blank" rel="noopener noreferrer">
            <Icon name="wa" />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="band">
        <div className="wrap fcols">
          <div className="fbrand">
            <img src={img('logo')} alt="" />
            <b>Amurutha Pickles</b>
            <span className="te">అమ్మ! ఆవకాయ.. అమృతం!</span>
            <p>Homemade Telugu pickles with no preservatives, made with love.</p>
          </div>
          <div>
            <h5>Quick links</h5>
            <a href="#top">Home</a>
            <a href="#shop">Shop</a>
            <a href="#about">About us</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h5>Categories</h5>
            <a href="#veg">Veg pickles</a>
            <a href="#nonveg">Non-veg pickles</a>
            <a href="#signature">Signature pickles</a>
          </div>
          <div>
            <h5>Order</h5>
            <p>WhatsApp: <b className="nw">{WHATSAPP_DISPLAY}</b></p>
            <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" />
              Order on WhatsApp
            </a>
          </div>
        </div>
        <div className="wrap fbottom">© {new Date().getFullYear()} Amurutha Pickles. All rights reserved.</div>
      </footer>

      <CartDrawer />
    </CartProvider>
  );
}
