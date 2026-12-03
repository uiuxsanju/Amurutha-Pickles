import Link from 'next/link';
import { Icon } from '@/components/Icons';
import Menu from '@/components/Menu';
import ProductCard from '@/components/ProductCard';
import SectionHead from '@/components/SectionHead';
import { BY_ID, NON_VEG, PRODUCTS, VEG, WHATSAPP_DISPLAY, img, rupees, waLink } from '@/lib/products';

const signature = ['aavakaya', 'gongura', 'maagaya', 'gongura-pandumirchi', 'chicken-boneless', 'mutton-boneless', 'prawns', 'fish-koramen'];

const trust = [
  { icon: 'shield', t: 'No preservatives', d: 'Nothing artificial in any jar' },
  { icon: 'leaf', t: '100% natural', d: 'Real produce, spices and oil' },
  { icon: 'heart', t: 'Homemade with love', d: 'Small home-kitchen batches' },
  { icon: 'wa', t: 'Easy WhatsApp orders', d: WHATSAPP_DISPLAY },
] as const;

const minHalf = (l: typeof VEG) => Math.min(...l.map((p) => p.half));

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-banner">
          <img
            src={img('hero-banner')}
            alt="Homemade Andhra pickle in a clay bowl with pickle jars, red chillies and Warli art"
            width={1672}
            height={941}
            fetchPriority="high"
          />
        </div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="te hero-te">అమ్మ! ఆవకాయ.. అమృతం!</p>
            <h1>Authentic Andhra pickles, made the way Amma makes them</h1>
            <p className="hero-lead">
              {PRODUCTS.length} homemade veg and non-veg pickles with no preservatives. Choose ½ kg or 1 kg and order
              straight on WhatsApp.
            </p>
            <div className="hero-ctas">
              <Link className="btn btn-primary" href="/#shop">Shop all pickles</Link>
              <a className="btn btn-wa" href={waLink('Hello Amma Avakaya Amrutham! I would like to place an order.')} target="_blank" rel="noopener noreferrer">
                <Icon name="wa" />
                Order on WhatsApp
              </a>
            </div>
            <p className="hero-from">
              Veg from <b>{rupees(minHalf(VEG))}</b> · Non-veg from <b>{rupees(minHalf(NON_VEG))}</b> per ½ kg
            </p>
          </div>
        </div>
      </section>

      <section className="trust">
        <div className="wrap trust-in">
          {trust.map((x) => (
            <div key={x.t}>
              <Icon name={x.icon} size={26} />
              <span>
                <b>{x.t}</b>
                <small>{x.d}</small>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="band ivory" id="categories">
        <div className="wrap">
          <SectionHead title="Shop by category" te="వర్గాల వారీగా" />
          <div className="cats">
            {[
              { id: 'veg', name: 'Veg pickles', te: 'శాకాహార పచ్చళ్ళు', imgs: ['aavakaya', 'gongura', 'tomato'], list: VEG, desc: 'Aavakaya, Maagaya, Gongura, Tomato, Amla and more' },
              { id: 'nonveg', name: 'Non-veg pickles', te: 'మాంసాహార పచ్చళ్ళు', imgs: ['chicken-boneless', 'prawns', 'mutton-bone'], list: NON_VEG, desc: 'Chicken, Mutton, Prawns and Fish pickles' },
            ].map((c) => (
              <Link key={c.id} href={`/#${c.id}`} className="cat">
                <div className="cat-imgs">
                  {c.imgs.map((i) => (
                    <img key={i} src={img(i)} alt="" width={1000} height={1000} loading="lazy" />
                  ))}
                </div>
                <div className="cat-body">
                  <h3>{c.name}</h3>
                  <span className="te">{c.te}</span>
                  <p>{c.desc}</p>
                  <div className="cat-foot">
                    <span>
                      {c.list.length} pickles · from <b>{rupees(minHalf(c.list))}</b>
                    </span>
                    <span className="cat-cta">Shop now →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band white" id="signature">
        <div className="wrap">
          <SectionHead title="Our signature pickles" te="మా ప్రత్యేకతలు" sub="The classics every Telugu home keeps on the table." />
          <div className="pgrid">
            {signature.map((id) => (
              <ProductCard key={id} p={BY_ID[id]} tag={id === 'aavakaya' ? 'Signature' : undefined} />
            ))}
          </div>
        </div>
      </section>

      <div className="ivory-wrap">
        <Menu />
      </div>

      <section className="band sand" id="about">
        <div className="wrap about">
          <div className="about-img">
            <img src={img('our-story')} alt="Homemade pickle in a clay bowl with a pickle jar, chilli powder, garlic and dried red chillies" width={1199} height={1312} loading="lazy" />
          </div>
          <div className="about-copy">
            <SectionHead title="Our story" te="దేశీ రుచులు.. ఇంటి వంటలు" align="left" />
            <p>
              Every jar from Amma Avakaya Amrutham is made in a Telugu home kitchen with traditional Andhra recipes: good
              produce, spices, salt and oil, and plenty of patience.
            </p>
            <p>Nothing artificial goes in. No preservatives, no shortcuts, just the taste you remember from Amma&apos;s kitchen.</p>
            <ul className="about-points">
              <li><Icon name="shield" size={22} /> <span><b>No preservatives</b> Nothing artificial in any jar.</span></li>
              <li><Icon name="leaf" size={22} /> <span><b>100% natural</b> Real produce, real spices.</span></li>
              <li><Icon name="heart" size={22} /> <span><b>Homemade with love</b> Made by hand, the Telugu way.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band white" id="how">
        <div className="wrap">
          <SectionHead title="How to order" te="ఆర్డర్ ఎలా చేయాలి" />
          <ol className="steps">
            <li><b>Choose your pickles</b><span>Pick ½ kg or 1 kg for each pickle and add it to your cart.</span></li>
            <li><b>Send on WhatsApp</b><span>Your cart becomes a ready-made order message to {WHATSAPP_DISPLAY}.</span></li>
            <li><b>We confirm and deliver</b><span>We reply on WhatsApp to confirm payment and delivery.</span></li>
          </ol>
        </div>
      </section>

      <section className="band ivory" id="contact">
        <div className="wrap contact">
          <div>
            <SectionHead title="Contact us" te="మమ్మల్ని సంప్రదించండి" align="left" />
            <p>Questions about a pickle, a bulk order or delivery? Message us on WhatsApp and we&apos;ll reply as soon as we can.</p>
          </div>
          <div className="contact-card">
            <span className="lbl">WhatsApp orders and enquiries</span>
            <b className="contact-phone">{WHATSAPP_DISPLAY}</b>
            <a className="btn btn-wa btn-block" href={waLink('Hello Amma Avakaya Amrutham! I have a question.')} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
