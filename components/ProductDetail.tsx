'use client';

import Link from 'next/link';
import { useState } from 'react';
import { img, price, quickOrder, rupees, sizeLabel, type Product, type Size } from '@/lib/products';
import { useCart } from './CartContext';
import { Icon } from './Icons';
import { SizeSelect, VegMark } from './ProductCard';

export default function ProductDetail({ p }: { p: Product }) {
  const { add, showToast, setOpen } = useCart();
  const [s, setS] = useState<Size>('h');
  const [q, setQ] = useState(1);

  const onAdd = () => {
    add(p.id, s, q);
    showToast(`${p.name} (${sizeLabel(s)}) × ${q} added to cart`);
  };

  return (
    <section className="band pdp">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href={`/#${p.cat}`}>{p.cat === 'veg' ? 'Veg pickles' : 'Non-veg pickles'}</Link> / <span>{p.name}</span>
        </nav>
        <div className="pdp-grid">
          <div className="pdp-img">
            <img src={img(p.id)} alt={`${p.name} pickle`} width={1000} height={1000} />
          </div>
          <div className="pdp-info">
            <div className="pdp-cat">
              <VegMark cat={p.cat} /> {p.cat === 'veg' ? 'Veg pickle' : 'Non-veg pickle'}
            </div>
            <h1>{p.name}</h1>
            <p className="te pdp-te">{p.telugu}</p>
            <p className="pdp-desc">{p.desc}</p>
            <div className="pdp-price">
              {rupees(price(p, s) * q)}
              <small>
                {' '}
                {q > 1 ? `(${q} × ${rupees(price(p, s))})` : `/ ${sizeLabel(s)}`}
              </small>
            </div>
            <div className="pdp-row">
              <span className="lbl">Weight</span>
              <SizeSelect p={p} s={s} setS={setS} />
            </div>
            <div className="pdp-row">
              <span className="lbl">Quantity</span>
              <div className="qty big">
                <button aria-label="Decrease" onClick={() => setQ((v) => Math.max(1, v - 1))}>−</button>
                <span>{q}</span>
                <button aria-label="Increase" onClick={() => setQ((v) => Math.min(20, v + 1))}>+</button>
              </div>
            </div>
            <div className="pdp-actions">
              <button className="btn btn-primary" onClick={onAdd}>Add to cart</button>
              <button className="btn btn-outline" onClick={() => { onAdd(); setOpen(true); }}>Add and view cart</button>
            </div>
            <a className="btn btn-wa btn-block" href={quickOrder(p, s, q)} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" />
              Order this on WhatsApp
            </a>
            <ul className="pdp-points">
              <li><Icon name="shield" size={18} /> No preservatives</li>
              <li><Icon name="leaf" size={18} /> 100% natural ingredients</li>
              <li><Icon name="heart" size={18} /> Homemade with love</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
