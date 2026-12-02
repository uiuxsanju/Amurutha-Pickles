'use client';

import { useEffect, useRef, useState } from 'react';
import { BY_ID, img, price, rupees, sizeLabel, sizeText, waLink } from '@/lib/products';
import { lineTotal, useCart, type Line } from './CartContext';
import { Icon } from './Icons';

function orderMessage(lines: Line[], total: number, name: string, addr: string) {
  const rows = lines.map(
    (l, i) => `${i + 1}. ${BY_ID[l.id].name} pickle, ${sizeText(l.s)} x ${l.q} = ${rupees(lineTotal(l))}`
  );
  return (
    `Hello Amurutha Pickles! I would like to place an order:\n\n${rows.join('\n')}\n\nTotal: ${rupees(total)}` +
    (name ? `\n\nName: ${name}` : '') +
    (addr ? `\nAddress: ${addr}` : '') +
    `\n\nPlease confirm my order.`
  );
}

export default function CartDrawer() {
  const { lines, total, open, setOpen, setQty, remove, toast, showToast } = useCart();
  const [name, setName] = useState('');
  const [addr, setAddr] = useState('');
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  const href = lines.length ? waLink(orderMessage(lines, total, name.trim(), addr.trim())) : waLink();

  return (
    <>
      <a
        className="btn btn-wa fab"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
      >
        <Icon name="wa" />
        <span>{lines.length ? `Send order · ${rupees(total)}` : 'WhatsApp'}</span>
      </a>

      <div className="scrim" hidden={!open} onClick={() => setOpen(false)} />
      <aside className="drawer" hidden={!open} aria-label="Your cart">
        <div className="dhd">
          <h3>Your order</h3>
          <button ref={closeRef} className="x" onClick={() => setOpen(false)} aria-label="Close cart">
            ×
          </button>
        </div>
        <div className="dbody">
          {lines.length ? (
            lines.map((l, i) => {
              const p = BY_ID[l.id];
              return (
                <div className="line" key={`${l.id}-${l.s}`}>
                  <img src={img(p.id)} alt="" />
                  <div>
                    <b>{p.name}</b>
                    <small>
                      {sizeLabel(l.s)} · {rupees(price(p, l.s))} each
                    </small>
                    <div className="qty" style={{ width: 'max-content' }}>
                      <button aria-label="Less" onClick={() => setQty(i, l.q - 1)}>−</button>
                      <span>{l.q}</span>
                      <button aria-label="More" onClick={() => setQty(i, l.q + 1)}>+</button>
                    </div>
                  </div>
                  <div className="r">
                    <b>{rupees(lineTotal(l))}</b>
                    <br />
                    <button className="rm" onClick={() => remove(i)}>
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty">
              <img src={img('hero-pot')} alt="" />
              <p>
                <b>Your cart is empty</b>
                <br />
                Add a pickle or two from the menu.
              </p>
              <a className="btn btn-y" href="#menu" onClick={() => setOpen(false)}>
                Browse pickles
              </a>
            </div>
          )}
        </div>
        {lines.length > 0 && (
          <div className="dft">
            <label htmlFor="cName">Your name</label>
            <input id="cName" autoComplete="name" placeholder="e.g. Lakshmi" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="cAddr">Delivery address and pincode</label>
            <textarea
              id="cAddr"
              autoComplete="street-address"
              placeholder="House no., street, city, pincode"
              value={addr}
              onChange={(e) => setAddr(e.target.value)}
            />
            <div className="tot">
              <span>Total</span>
              <b>{rupees(total)}</b>
            </div>
            <a
              className="btn btn-wa"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => showToast('Opening WhatsApp with your order…')}
            >
              <Icon name="wa" />
              Send order on WhatsApp
            </a>
            <p className="note">Opens WhatsApp with your order filled in. Delivery charges, if any, are confirmed on chat.</p>
          </div>
        )}
      </aside>
      <div className="toast" hidden={!toast} role="status">
        {toast}
      </div>
    </>
  );
}
