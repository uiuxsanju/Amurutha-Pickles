import Link from 'next/link';
import { NON_VEG, VEG, WHATSAPP_DISPLAY, img, waLink } from '@/lib/products';
import { Icon } from './Icons';

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap fcols">
        <div className="fbrand">
          <img src={img('logo')} alt="" width={72} height={72} />
          <b>Amma Avakaya Amrutham</b>
          <span className="te">అమ్మ! ఆవకాయ.. అమృతం!</span>
          <p>Traditional Andhra pickles, homemade with love and no preservatives.</p>
        </div>
        <div>
          <h5>Veg pickles</h5>
          {VEG.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/product/${p.id}/`}>{p.name}</Link>
          ))}
          <Link href="/#veg">View all {VEG.length} →</Link>
        </div>
        <div>
          <h5>Non-veg pickles</h5>
          {NON_VEG.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/product/${p.id}/`}>{p.name}</Link>
          ))}
          <Link href="/#nonveg">View all {NON_VEG.length} →</Link>
        </div>
        <div>
          <h5>Order &amp; contact</h5>
          <p>We take orders on WhatsApp and confirm payment and delivery with you on chat.</p>
          <p className="fphone">{WHATSAPP_DISPLAY}</p>
          <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="wa" />
            Order on WhatsApp
          </a>
        </div>
      </div>
      <div className="fbar">
        <div className="wrap">© {new Date().getFullYear()} Amma Avakaya Amrutham · <span className="te">తెలుగింటి పచ్చళ్ళు</span></div>
      </div>
    </footer>
  );
}
