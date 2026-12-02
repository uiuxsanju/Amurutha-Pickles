'use client';

import { useState } from 'react';
import { NON_VEG, VEG } from '@/lib/products';
import ProductCard from './ProductCard';

type Filter = 'all' | 'veg' | 'nonveg';

export default function Menu() {
  const [f, setF] = useState<Filter>('all');
  return (
    <section className="band" id="menu">
      <div className="wrap">
        <div className="sechead">
          <div>
            <h2>Our pickles</h2>
            <p>
              Pick a size, add to cart, and send one order on WhatsApp. Or tap “Order this now” to message us about a
              single pickle.
            </p>
          </div>
          <div className="tabs" role="group" aria-label="Filter">
            {(
              [
                ['all', 'All'],
                ['veg', 'Veg'],
                ['nonveg', 'Non-veg'],
              ] as [Filter, string][]
            ).map(([k, label]) => (
              <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="cat veg" hidden={f === 'nonveg'}>
          <div className="cathd">
            <span className="dot" />
            <h3>Veg pickles</h3>
            <span className="te">శాకాహార పచ్చళ్ళు</span>
          </div>
          <div className="grid">
            {VEG.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </div>
        <div className="cat nonveg" hidden={f === 'veg'}>
          <div className="cathd">
            <span className="dot" />
            <h3>Non-veg pickles</h3>
            <span className="te">మాంసాహార పచ్చళ్ళు</span>
          </div>
          <div className="grid">
            {NON_VEG.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
