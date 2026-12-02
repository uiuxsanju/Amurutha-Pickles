'use client';

import { useState } from 'react';
import { img, price, rupees, sizeLabel, sizeText, waLink, type Product, type Size } from '@/lib/products';
import { useCart } from './CartContext';
import { Icon } from './Icons';

export default function ProductCard({ p }: { p: Product }) {
  const { add, showToast } = useCart();
  const [s, setS] = useState<Size>('h');
  const [q, setQ] = useState(1);
  const [added, setAdded] = useState(false);

  const quick = waLink(
    `Hello Amurutha Pickles! I would like to order:\n${p.name} pickle, ${sizeText(s)} x ${q} = ${rupees(price(p, s) * q)}\n\nPlease confirm availability and delivery.`
  );

  const onAdd = () => {
    add(p.id, s, q);
    showToast(`${p.name} (${sizeLabel(s)}) added to cart`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="card">
      <div className="ctop">
        <div className="ph">
          <img src={img(p.id)} alt={`${p.name} pickle`} loading="lazy" />
        </div>
        <div>
          <h4>{p.name}</h4>
          <div className="te">{p.telugu}</div>
        </div>
      </div>
      <div className="sizes" role="group" aria-label="Size">
        {(['h', 'k'] as Size[]).map((k) => (
          <button key={k} aria-pressed={s === k} onClick={() => setS(k)}>
            {sizeLabel(k)}
            <b>{rupees(price(p, k))}</b>
          </button>
        ))}
      </div>
      <div className="acts">
        <div className="qty">
          <button aria-label="Less" onClick={() => setQ((v) => Math.max(1, v - 1))}>−</button>
          <span>{q}</span>
          <button aria-label="More" onClick={() => setQ((v) => Math.min(20, v + 1))}>+</button>
        </div>
        <button className={`btn add${added ? ' ok' : ''}`} onClick={onAdd}>
          {added ? 'Added ✓' : 'Add to cart'}
        </button>
        <a className="quick" href={quick} target="_blank" rel="noopener noreferrer">
          <Icon name="wa" size={16} />
          Order this now
        </a>
      </div>
    </article>
  );
}
