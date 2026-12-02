'use client';

import { img } from '@/lib/products';
import { useCart } from './CartContext';

export default function Header() {
  const { count, setOpen } = useCart();
  return (
    <header>
      <div className="hd wrap">
        <a className="brand" href="#top">
          <img src={img('logo')} alt="Amurutha Pickles logo" />
          <span>
            <b>Amurutha</b>
            <small>తెలుగింటి పచ్చళ్ళు</small>
          </span>
        </a>
        <nav aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#story">Our promise</a>
          <a href="#how">How to order</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="btn cartbtn" onClick={() => setOpen(true)} aria-label="Open cart">
          Cart <span className="n">{count}</span>
        </button>
      </div>
    </header>
  );
}
