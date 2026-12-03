'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BY_ID, img, price, rupees, sizeLabel, sizeText, waLink } from '@/lib/products';
import { lineTotal, useCart, type Line } from './CartContext';
import { Icon } from './Icons';

function orderMessage(lines: Line[], total: number, name: string, phone: string, addr: string) {
  const rows = lines.map(
    (l, i) => `${i + 1}. ${BY_ID[l.id].name} pickle, ${sizeText(l.s)} x ${l.q} = ${rupees(lineTotal(l))}`
  );
  return (
    `Hello Amurutha Pickles! I would like to place an order:\n\n${rows.join('\n')}\n\nTotal: ${rupees(total)}` +
    (name ? `\n\nName: ${name}` : '') +
    (phone ? `\nPhone: ${phone}` : '') +
    (addr ? `\nAddress: ${addr}` : '') +
    `\n\nPlease confirm my order.`
  );
}

export default function CartDrawer() {
  const { lines, count, total, open, setOpen, setQty, remove, toast, showToast } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [addr, setAddr] = useState('');
  const closeRef = useRef<HTMLButtonElement>(null);
  const onProduct = (usePathname() || '').includes('/product/');

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  const href = lines.length ? waLink(orderMessage(lines, total, name.trim(), phone.trim(), addr.trim())) : waLink();

  return (
    <>
      <a className={`fab${onProduct && !lines.length ? ' fab-pdp' : ''}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={lines.length ? `Send order on WhatsApp, ${rupees(total)}` : 'Chat on WhatsApp'}>
        <Icon name="wa" size={26} />
        {lines.length > 0 && <span>Send order · {rupees(total)}</span>}
      </a>

      <div className="scrim" hidden={!open} onClick={() => setOpen(false)} />
      <aside className="drawer" hidden={!open} aria-label="Your cart" role="dialog" aria-modal="true">
        <div className="dhead">
          <div>
            <h2>Your cart</h2>
            <span>{count} {count === 1 ? 'item' : 'items'}</span>
          </div>
          <button ref={closeRef} className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart">
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="dbody">
          {lines.length ? (
            lines.map((l, i) => {
              const p = BY_ID[l.id];
              return (
                <div className="line" key={`${l.id}-${l.s}`}>
                  <Link href={`/product/${p.id}/`} onClick={() => setOpen(false)}>
                    <img src={img(p.id)} alt="" width={76} height={76} />
                  </Link>
                  <div className="line-mid">
                    <b>{p.name}</b>
                    <small>
                      {sizeLabel(l.s)} · {rupees(price(p, l.s))}
                    </small>
                    <div className="qty">
                      <button aria-label="Decrease" onClick={() => setQty(i, l.q - 1)}>−</button>
                      <span>{l.q}</span>
                      <button aria-label="Increase" onClick={() => setQty(i, l.q + 1)}>+</button>
                    </div>
                  </div>
                  <div className="line-end">
                    <b>{rupees(lineTotal(l))}</b>
                    <button className="rm" onClick={() => remove(i)}>Remove</button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty">
              <img src={img('aavakaya')} alt="" width={140} height={140} />
              <p>
                <b>Your cart is empty</b>
                <br />
                Add a pickle or two to get started.
              </p>
              <Link className="btn btn-primary" href="/#shop" onClick={() => setOpen(false)}>
                Browse pickles
              </Link>
            </div>
          )}
        </div>
        {lines.length > 0 && (
          <div className="dfoot">
            <div className="fields">
              <label>
                Your name
                <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Lakshmi" />
              </label>
              <label>
                Phone
                <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" />
              </label>
              <label className="full">
                Delivery address and pincode
                <textarea autoComplete="street-address" value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="House no., street, city, pincode" />
              </label>
            </div>
            <div className="tot">
              <span>Total</span>
              <b>{rupees(total)}</b>
            </div>
            <a className="btn btn-wa btn-block" href={href} target="_blank" rel="noopener noreferrer" onClick={() => showToast('Opening WhatsApp with your order…')}>
              <Icon name="wa" />
              Send order on WhatsApp
            </a>
            <p className="note">Your order opens in WhatsApp, ready to send. We confirm payment and delivery on chat.</p>
          </div>
        )}
      </aside>
      <div className={`toast${open ? ' top' : ''}`} hidden={!toast} role="status">
        {toast}
      </div>
    </>
  );
}
