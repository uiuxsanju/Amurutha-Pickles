'use client';

import { useState } from 'react';
import { img } from '@/lib/products';
import { useCart } from './CartContext';

const links = [
  ['#top', 'Home'],
  ['#shop', 'Shop'],
  ['#categories', 'Categories'],
  ['#about', 'About us'],
  ['#contact', 'Contact'],
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  return (
    <>
      <div className="announce">
        <span>Homemade with love</span>
        <i aria-hidden="true">•</i>
        <span>No preservatives</span>
        <i aria-hidden="true">•</i>
        <span>Order easily on WhatsApp</span>
      </div>
      <header>
        <div className="hd wrap">
          <a className="brand" href="#top">
            <img src={img('logo')} alt="Amurutha Pickles logo" />
            <span>
              <b>Amurutha Pickles</b>
              <small>తెలుగింటి పచ్చళ్ళు</small>
            </span>
          </a>
          <nav aria-label="Main" className={menu ? 'open' : ''}>
            {links.map(([h, l]) => (
              <a key={h} href={h} onClick={() => setMenu(false)}>
                {l}
              </a>
            ))}
          </nav>
          <button className="btn cartbtn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 7h14l-1.5 12h-11L5 7Zm4 0V5a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="cl">Cart</span>
            <span className="n">{count}</span>
          </button>
          <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
