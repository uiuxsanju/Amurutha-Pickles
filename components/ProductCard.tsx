'use client';

import { useState } from 'react';
import { img, price, rupees, sizeLabel, sizeText, waLink, type Product, type Size } from '@/lib/products';
import { useCart } from './CartContext';
import { Icon } from './Icons';

export default function ProductCard({ p, tag }: { p: Product; tag?: string }) {
  const { add, showToast } = useCart();
  const [s, setS] = useState<Size>('h');
  const [added, setAdded] = useState(false);

  const quick = waLink(
    `Hello Amurutha Pickles! I would like to order:\n${p.name} pickle, ${sizeText(s)} x 1 = ${rupees(price(p, s))}\n\nPlease confirm availability and delivery.`
  );

  const onAdd = () => {
    add(p.id, s, 1);
    showToast(`${p.name} (${sizeLabel(s)}) added to cart`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className={`pcard ${p.cat}`}>
      <div className={`pimg${p.cutout ? ' cut' : ''}`}>
        <img src={p.cutout ?? img(p.id)} alt={`${p.name} pickle`} loading="lazy" />
        <span className="vtag" title={p.cat === 'veg' ? 'Veg' : 'Non-veg'}>
          <span className="dot" />
        </span>
        {tag && <span className="ribbon">{tag}</span>}
      </div>
      <div className="pbody">
        <h4>
          {p.name} <span className="te">({p.telugu})</span>
        </h4>
        <div className="pills" role="group" aria-label="Size">
          {(['h', 'k'] as Size[]).map((k) => (
            <button key={k} aria-pressed={s === k} onClick={() => setS(k)}>
              {sizeLabel(k)}
            </button>
          ))}
        </div>
        <div className="prow">
          <div className="pp">
            {rupees(price(p, s))}
            <small>/ {sizeLabel(s)}</small>
          </div>
          <button className={`btn addb${added ? ' ok' : ''}`} onClick={onAdd} aria-label={`Add ${p.name} to cart`}>
            {added ? 'Added ✓' : 'Add'}
          </button>
        </div>
        <a className="quick" href={quick} target="_blank" rel="noopener noreferrer">
          <Icon name="wa" size={15} />
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}
