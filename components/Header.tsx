'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { WHATSAPP_DISPLAY, img, waLink } from '@/lib/products';
import { useCart } from './CartContext';
import { Icon } from './Icons';

const nav: [string, string][] = [
  ['/', 'Home'],
  ['/#shop', 'All pickles'],
  ['/#veg', 'Veg pickles'],
  ['/#nonveg', 'Non-veg pickles'],
  ['/#about', 'Our story'],
  ['/#contact', 'Contact'],
];

export default function Header() {
  const { count, setOpen, query, setQuery } = useCart();
  const [menu, setMenu] = useState(false);
  const [text, setText] = useState(query);
  const router = useRouter();
  const path = usePathname();

  useEffect(() => setText(query), [query]);

  const goToResults = () => {
    if (path !== '/') router.push('/#shop');
    else document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(text.trim());
    setMenu(false);
    (document.activeElement as HTMLElement | null)?.blur();
    goToResults();
  };

  return (
    <header className="site-head">
      <div className="announce">
        <span>Homemade Andhra pickles · No preservatives · Order on WhatsApp {WHATSAPP_DISPLAY}</span>
      </div>
      <div className="head-main">
        <div className="wrap head-row">
          <button className="icon-btn burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            <Icon name={menu ? 'close' : 'menu'} size={24} />
          </button>
          <Link className="brand" href="/" onClick={() => setMenu(false)}>
            <img src={img('logo')} alt="" width={52} height={52} />
            <span>
              <b>Amurutha Pickles</b>
              <small className="te">తెలుగింటి పచ్చళ్ళు</small>
            </span>
          </Link>
          <form className="search" role="search" action="#shop" onSubmit={submit}>
            <Icon name="search" size={18} />
            <input
              type="search"
              placeholder="Search pickles, e.g. Gongura, Prawns"
              aria-label="Search pickles"
              value={text}
              onChange={(e) => {
                const v = e.target.value;
                setText(v);
                // Results update as you type when the shop list is on this page.
                if (path === '/' || !v) setQuery(v.trim());
              }}
            />
            <button type="submit">Search</button>
          </form>
          <div className="head-actions">
            <a className="head-wa" href={waLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" size={20} />
              <span>
                <small>Order on WhatsApp</small>
                <b>{WHATSAPP_DISPLAY}</b>
              </span>
            </a>
            <button className="icon-btn cart-btn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
              <Icon name="bag" size={24} />
              <span className="cart-n">{count}</span>
              <span className="cart-l">Cart</span>
            </button>
          </div>
        </div>
      </div>
      <nav className={`catnav${menu ? ' open' : ''}`} aria-label="Categories">
        <div className="wrap">
          {nav.map(([h, l]) => (
            <Link key={h} href={h} onClick={() => setMenu(false)}>
              {l}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
