'use client';

import Link from 'next/link';
import { useState } from 'react';
import { img, price, quickOrder, rupees, sizeLabel, type Product, type Size } from '@/lib/products';
import { useCart } from './CartContext';
import { Icon } from './Icons';

export function VegMark({ cat }: { cat: Product['cat'] }) {
  return <span className={`vmark ${cat}`} title={cat === 'veg' ? 'Veg' : 'Non-veg'} aria-label={cat === 'veg' ? 'Veg' : 'Non-veg'} />;
}

export function SizeSelect({ p, s, setS }: { p: Product; s: Size; setS: (s: Size) => void }) {
  return (
    <div className="sizes" role="radiogroup" aria-label="Weight">
      {(['h', 'k'] as Size[]).map((k) => (
        <button key={k} role="radio" aria-checked={s === k} onClick={() => setS(k)}>
          {sizeLabel(k)}
        </button>
      ))}
    </div>
  );
}

export default function ProductCard({ p, tag }: { p: Product; tag?: string }) {
  const { add, showToast } = useCart();
  const [s, setS] = useState<Size>('h');
  const [added, setAdded] = useState(false);
  const href = `/product/${p.id}/`;

  const onAdd = () => {
    add(p.id, s, 1);
    showToast(`${p.name} (${sizeLabel(s)}) added to cart`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="pcard">
      <Link href={href} className="pimg" aria-label={p.name}>
        <img src={img(p.id)} alt={`${p.name} pickle`} loading="lazy" width={1000} height={1000} />
        <VegMark cat={p.cat} />
        {tag && <span className="ptag">{tag}</span>}
      </Link>
      <div className="pbody">
        <Link href={href} className="pname">
          <h3>{p.name}</h3>
          <span className="te">{p.telugu}</span>
        </Link>
        <div className="pprice">
          {rupees(price(p, s))}
          <small> / {sizeLabel(s)}</small>
        </div>
        <SizeSelect p={p} s={s} setS={setS} />
        <button className={`btn btn-primary btn-block${added ? ' ok' : ''}`} onClick={onAdd}>
          {added ? 'Added to cart ✓' : 'Add to cart'}
        </button>
        <a className="pwa" href={quickOrder(p, s)} target="_blank" rel="noopener noreferrer">
          <Icon name="wa" size={15} />
          <span className="pwa-l">Order on </span>WhatsApp
        </a>
      </div>
    </article>
  );
}
