import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartContext';
import Header from '@/components/Header';
import { Icon, IconSprite } from '@/components/Icons';
import Menu from '@/components/Menu';
import { PRODUCTS, WHATSAPP_DISPLAY, img, waLink } from '@/lib/products';

const promises = [
  { icon: 'shield', title: 'No preservatives', sub: 'Nothing artificial, ever', short: 'No preservatives' },
  { icon: 'leaf', title: '100% natural', sub: 'Real produce and spices', short: '100% natural ingredients' },
  { icon: 'heart', title: 'Homemade', sub: 'Made by hand, with love', short: 'Homemade with love' },
] as const;

const steps = [
  { t: 'Choose your pickles', d: 'Pick ½ kg or 1 kg for each pickle and add it to your cart.' },
  { t: 'Send on WhatsApp', d: `Your cart becomes a ready-made order message to ${WHATSAPP_DISPLAY}.` },
  { t: 'We confirm and deliver', d: 'We reply on WhatsApp to confirm your order, payment and delivery.' },
];

export default function Home() {
  return (
    <CartProvider>
      <IconSprite />
      <Header />

      <section className="hero band" id="top">
        <div className="hgrid wrap">
          <div className="hcopy">
            <p className="te big">అమ్మ! ఆవకాయ.. అమృతం!</p>
            <h1>Homemade Telugu pickles, the way Amma makes them</h1>
            <p className="lead">
              Fresh produce, real spices and old family recipes. {PRODUCTS.length} veg and non-veg pickles, made by hand
              at home and ordered straight on WhatsApp.
            </p>
            <div className="ctas">
              <a className="btn btn-y" href="#menu">See the menu</a>
              <a className="btn btn-ghost" href={waLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="wa" />
                Order on WhatsApp
              </a>
            </div>
            <ul className="promise">
              {promises.map((p) => (
                <li key={p.icon}>
                  <Icon name={p.icon} className="" />
                  {p.short}
                </li>
              ))}
            </ul>
          </div>
          <div className="pot" aria-hidden="true">
            <div className="ring" />
            <div className="disc">
              <img src={img('hero-pot')} alt="" />
            </div>
            <div className="tag">
              <span>
                <b>{PRODUCTS.length}</b>pickles
              </span>
            </div>
          </div>
        </div>
      </section>

      <Menu />

      <section className="story band" id="story">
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

      <section className="band" id="how">
        <div className="wrap">
          <h2>Ordering takes a minute</h2>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.t}>
                <i>{i + 1}</i>
                <b>{s.t}</b>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta band" id="contact">
        <div className="ctagrid wrap">
          <div>
            <h2>Traditional flavours for every meal</h2>
            <div className="phone">{WHATSAPP_DISPLAY}</div>
          </div>
          <a
            className="btn btn-wa"
            href={waLink('Hello Amurutha Pickles! I would like to place an order.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="wa" />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <footer className="band" style={{ paddingBlock: 28 }}>
        <div className="fgrid wrap">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <img src={img('logo')} alt="" />
            <div>
              <b style={{ color: '#fff' }}>Amurutha Pickles</b>
              <div className="te" style={{ color: 'var(--yellow)' }}>అమ్మ! ఆవకాయ.. అమృతం!</div>
            </div>
          </div>
          <div>
            Orders on WhatsApp: <b style={{ color: '#fff', whiteSpace: 'nowrap' }}>{WHATSAPP_DISPLAY}</b>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </CartProvider>
  );
}
