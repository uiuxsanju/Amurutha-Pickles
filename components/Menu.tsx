'use client';

import { useEffect, useState } from 'react';
import { NON_VEG, VEG } from '@/lib/products';
import ProductCard from './ProductCard';

type Filter = 'all' | 'veg' | 'nonveg';

export default function Menu() {
  const [f, setF] = useState<Filter>('all');

  // Category tiles link to #veg / #nonveg: switch the filter to match.
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (h === 'veg' || h === 'nonveg') setF(h);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const list = f === 'veg' ? VEG : f === 'nonveg' ? NON_VEG : [...VEG, ...NON_VEG];

  return (
    <section className="band" id="shop">
      <span id="veg" className="anchor" />
      <span id="nonveg" className="anchor" />
      <div className="wrap">
        <div className="sechead">
          <div>
            <h2>Shop all pickles</h2>
            <p>Every pickle comes in ½ kg and 1 kg. Add to cart and send one order on WhatsApp.</p>
          </div>
          <div className="tabs" role="group" aria-label="Filter">
            {(
              [
                ['all', `All (${VEG.length + NON_VEG.length})`],
                ['veg', `Veg (${VEG.length})`],
                ['nonveg', `Non-veg (${NON_VEG.length})`],
              ] as [Filter, string][]
            ).map(([k, label]) => (
              <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
