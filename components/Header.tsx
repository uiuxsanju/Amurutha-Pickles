'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BY_ID, PRODUCTS, WHATSAPP_DISPLAY, img, matches, rupees, waLink } from '@/lib/products';
import { useCart } from './CartContext';
import { Icon } from './Icons';

const POPULAR = ['aavakaya', 'gongura', 'chicken-boneless', 'prawns'];

const rank = (name: string, q: string) => {
  const n = name.toLowerCase();
  const t = q.trim().toLowerCase();
  if (n.startsWith(t)) return 0;
  if (n.split(' ').some((w) => w.startsWith(t))) return 1;
  if (n.includes(t)) return 2;
  return 3;
};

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

  const [focus, setFocus] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // On phones the category chips tuck away while scrolling down to save space.
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 240);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const [hi, setHi] = useState(-1);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => setText(query), [query]);

  const typed = text.trim();
  const allMatches = useMemo(
    () =>
      typed
        ? PRODUCTS.filter((p) => matches(p, typed)).sort((a, b) => rank(a.name, typed) - rank(b.name, typed))
        : [],
    [typed]
  );
  const suggestions = typed ? allMatches.slice(0, 6) : POPULAR.map((id) => BY_ID[id]).filter(Boolean);
  const showList = focus;

  useEffect(() => setHi(-1), [typed]);

  // Close the suggestions when tapping anywhere outside the search box.
  useEffect(() => {
    if (!focus) return;
    const away = (e: PointerEvent) => {
      if (!formRef.current?.contains(e.target as Node)) setFocus(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [focus]);

  const openProduct = (id: string) => {
    setFocus(false);
    setMenu(false);
    (document.activeElement as HTMLElement | null)?.blur();
    router.push(`/product/${id}/`);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocus(true);
      setHi((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHi((h) => Math.max(h - 1, -1));
    } else if (e.key === 'Escape') {
      setFocus(false);
    } else if (e.key === 'Enter' && hi >= 0 && suggestions[hi]) {
      e.preventDefault();
      openProduct(suggestions[hi].id);
    }
  };

  const goToResults = () => {
    if (path !== '/') router.push('/#shop');
    else document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(text.trim());
    setMenu(false);
    setFocus(false);
    (document.activeElement as HTMLElement | null)?.blur();
    goToResults();
  };

  return (
    <header className={`site-head${scrolled ? ' scrolled' : ''}`}>
      <div className="announce">
        <span className="ann-long">Homemade Andhra pickles · No preservatives · Order on WhatsApp {WHATSAPP_DISPLAY}</span>
        <span className="ann-short">No preservatives · WhatsApp {WHATSAPP_DISPLAY}</span>
      </div>
      <div className="head-main">
        <div className="wrap head-row">
          <Link className="brand" href="/" onClick={() => setMenu(false)}>
            <img src={img('logo')} alt="Amma Avakaya Amrutham logo" width={80} height={80} />
            <span>
              <b>Amma Avakaya Amrutham</b>
              <small className="te">అమ్మ ఆవకాయ అమృతం</small>
            </span>
          </Link>
          <form ref={formRef} className="search" role="search" action="#shop" onSubmit={submit}>
            <Icon name="search" size={18} />
            <input
              type="search"
              placeholder="Search pickles, e.g. Gongura, Prawns"
              aria-label="Search pickles"
              autoComplete="off"
              role="combobox"
              aria-expanded={showList}
              aria-controls="search-suggest"
              aria-autocomplete="list"
              value={text}
              onFocus={() => setFocus(true)}
              onKeyDown={onKey}
              onChange={(e) => {
                const v = e.target.value;
                setText(v);
                setFocus(true);
                // Results update as you type when the shop list is on this page.
                if (path === '/' || !v) setQuery(v.trim());
              }}
            />
            <button type="submit">Search</button>
            {showList && (
              <div className="suggest" id="search-suggest" role="listbox">
                <p className="suggest-h">{typed ? (allMatches.length ? 'Pickles' : '') : 'Popular pickles'}</p>
                {typed && !allMatches.length && (
                  <p className="suggest-none">No pickles match “{typed}”. Try Aavakaya, Gongura, Chicken or Prawns.</p>
                )}
                {suggestions.map((p, i) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.id}/`}
                    role="option"
                    aria-selected={i === hi}
                    className={`suggest-item${i === hi ? ' on' : ''}`}
                    onMouseEnter={() => setHi(i)}
                    onClick={(e) => {
                      e.preventDefault();
                      openProduct(p.id);
                    }}
                  >
                    <img src={img(p.id)} alt="" width={48} height={48} loading="lazy" />
                    <span className="suggest-t">
                      <b>{p.name}</b>
                      <small className="te">{p.telugu}</small>
                    </span>
                    <span className="suggest-p">
                      {rupees(p.half)}
                      <small>/ ½ kg</small>
                    </span>
                  </Link>
                ))}
                {typed && allMatches.length > 0 && (
                  <button type="submit" className="suggest-all">
                    See all {allMatches.length} {allMatches.length === 1 ? 'result' : 'results'} for “{typed}” →
                  </button>
                )}
              </div>
            )}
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
            <Link
              key={h}
              href={h}
              onClick={(e) => {
                setMenu(false);
                // On the home page, jump straight to the section and pick the right tab.
                const hash = h.split('#')[1];
                if (path !== '/' || !hash) return;
                e.preventDefault();
                if (window.location.hash === '#' + hash) {
                  document.getElementById(hash)?.scrollIntoView();
                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                }
                else window.location.hash = hash;
              }}
            >
              {l}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
