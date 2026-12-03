'use client';

import { useEffect, useState } from 'react';
import { NON_VEG, PRODUCTS, VEG, matches } from '@/lib/products';
import { useCart } from './CartContext';
import ProductCard from './ProductCard';
import SectionHead from './SectionHead';

type Filter = 'all' | 'veg' | 'nonveg';

export default function Menu() {
  const [f, setF] = useState<Filter>('all');
  const { query, setQuery } = useCart();

  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (h === 'veg' || h === 'nonveg') {
        setF(h);
        setQuery('');
        document.getElementById('shop')?.scrollIntoView();
      } else if (h === 'shop') {
        setF('all');
        document.getElementById('shop')?.scrollIntoView();
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [setQuery]);

  // A search always looks through every pickle, not just the open tab.
  useEffect(() => {
    if (query) setF('all');
  }, [query]);

  const base = f === 'veg' ? VEG : f === 'nonveg' ? NON_VEG : PRODUCTS;
  const list = base.filter((p) => matches(p, query));

  return (
    <section className="band white" id="shop">
      <span id="veg" className="anchor" />
      <span id="nonveg" className="anchor" />
      <div className="wrap">
        {query ? (
          <div className="results-head">
            <h2>
              {list.length} {list.length === 1 ? 'result' : 'results'} for “{query}”
            </h2>
            <button className="btn btn-outline" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        ) : (
          <SectionHead title="Shop all pickles" te="అన్ని పచ్చళ్ళు" sub="Every pickle comes in ½ kg and 1 kg jars." />
        )}
        <div className="tabs" role="tablist" aria-label="Category">
          {(
            [
              ['all', 'All', PRODUCTS.length],
              ['veg', 'Veg', VEG.length],
              ['nonveg', 'Non-veg', NON_VEG.length],
            ] as [Filter, string, number][]
          ).map(([k, label, n]) => (
            <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)}>
              {label} <span>({n})</span>
            </button>
          ))}
        </div>
        {list.length ? (
          <div className="pgrid">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <div className="noresults">
            <p>No pickles match “{query}”. Try Aavakaya, Gongura, Chicken or Prawns.</p>
            <button className="btn btn-primary" onClick={() => setQuery('')}>
              Show all pickles
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
