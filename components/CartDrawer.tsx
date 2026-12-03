'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BY_ID, img, price, rupees, sizeLabel, sizeText, waLink } from '@/lib/products';
import { lineTotal, useCart, type Line } from './CartContext';
import { Icon } from './Icons';

type Details = { name: string; phone: string; address: string; city: string; pincode: string; notes: string };
const EMPTY: Details = { name: '', phone: '', address: '', city: '', pincode: '', notes: '' };
const DKEY = 'amurutha-details';

const cleanPhone = (v: string) => v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');

function check(d: Details) {
  const e: Partial<Record<keyof Details, string>> = {};
  if (d.name.trim().length < 2) e.name = 'Please enter your name';
  if (!/^[6-9]\d{9}$/.test(cleanPhone(d.phone))) e.phone = 'Enter a 10-digit mobile number';
  if (d.address.trim().length < 8) e.address = 'Enter house no., street and area';
  if (d.city.trim().length < 2) e.city = 'Enter your town or city';
  if (!/^[1-9]\d{5}$/.test(d.pincode.trim())) e.pincode = 'Enter a 6-digit pincode';
  return e;
}

function orderMessage(lines: Line[], total: number, d: Details) {
  const rows = lines.map((l, i) => {
    const p = BY_ID[l.id];
    return `${i + 1}. ${p.name} pickle\n    ${sizeText(l.s)} x ${l.q} @ ${rupees(price(p, l.s))} = *${rupees(lineTotal(l))}*`;
  });
  const items = lines.reduce((a, l) => a + l.q, 0);
  const phone = cleanPhone(d.phone);
  return [
    '*NEW ORDER - Amma Avakaya Amrutham*',
    '',
    '*Order details*',
    ...rows,
    '------------------------------',
    `Items: ${items} ${items === 1 ? 'jar' : 'jars'}`,
    `*Total amount: ${rupees(total)}*`,
    '',
    '*Delivery details*',
    `Name: ${d.name.trim()}`,
    `Phone: +91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
    `Address: ${d.address.trim().replace(/\s*\n\s*/g, ', ')}`,
    `City: ${d.city.trim()}`,
    `Pincode: ${d.pincode.trim()}`,
    ...(d.notes.trim() ? [`Note: ${d.notes.trim()}`] : []),
    '',
    'Please confirm my order, delivery charges and payment details. Thank you!',
  ].join('\n');
}

export default function CartDrawer() {
  const { lines, count, total, open, setOpen, setQty, remove, clear, toast, showToast } = useCart();
  const [step, setStep] = useState<'cart' | 'details'>('cart');
  const [d, setD] = useState<Details>(EMPTY);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ href: string; total: number; jars: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onProduct = (usePathname() || '').includes('/product/');

  useEffect(() => {
    if (open) closeRef.current?.focus();
    else {
      setStep('cart');
      setSent(null);
    }
  }, [open]);

  useEffect(() => {
    if (!lines.length) setStep('cart');
  }, [lines.length]);

  // Remember the customer's details on this device for next time.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DKEY) || 'null');
      if (saved) setD({ ...EMPTY, ...saved });
    } catch {}
  }, []);
  const set = (k: keyof Details) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = k === 'pincode' ? e.target.value.replace(/\D/g, '').slice(0, 6) : e.target.value;
    setD((prev) => {
      const next = { ...prev, [k]: v };
      try {
        localStorage.setItem(DKEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const errors = check(d);
  const valid = Object.keys(errors).length === 0;
  const err = (k: keyof Details) => (tried && errors[k] ? <em className="ferr">{errors[k]}</em> : null);
  const href = lines.length && valid ? waLink(orderMessage(lines, total, d)) : waLink();
  const goTo = (s: 'cart' | 'details') => {
    setStep(s);
    document.querySelector('.dbody')?.scrollTo(0, 0);
  };

  return (
    <>
      {lines.length ? (
        <button className="fab" onClick={() => setOpen(true)} aria-label={`Review order, ${rupees(total)}`}>
          <Icon name="wa" size={26} />
          <span>Order · {rupees(total)}</span>
        </button>
      ) : (
        <a className={`fab${onProduct ? ' fab-pdp' : ''}`} href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <Icon name="wa" size={26} />
        </a>
      )}

      <div className="scrim" hidden={!open} onClick={() => setOpen(false)} />
      <aside className="drawer" hidden={!open} aria-label="Your cart" role="dialog" aria-modal="true">
        <div className="dhead">
          <div>
            {step === 'details' && !sent && (
              <button className="dback" onClick={() => goTo('cart')}>
                ← Back to cart
              </button>
            )}
            <h2>{sent && !lines.length ? 'Order sent' : step === 'cart' ? 'Your cart' : 'Delivery details'}</h2>
            <span>
              {sent && !lines.length
                ? 'Your cart is now empty'
                : step === 'cart'
                ? `${count} ${count === 1 ? 'item' : 'items'}`
                : 'Step 2 of 2 · We need these to deliver your order'}
            </span>
          </div>
          <button ref={closeRef} className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart">
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="dbody">
          {sent && !lines.length ? (
            <div className="sent">
              <div className="sent-tick" aria-hidden="true">✓</div>
              <h3>Thank you! Your order is ready in WhatsApp</h3>
              <p>
                We&apos;ve opened WhatsApp with your order of {sent.jars} {sent.jars === 1 ? 'jar' : 'jars'} for{' '}
                <b>{rupees(sent.total)}</b>. Please tap <b>Send</b> there, and we&apos;ll confirm delivery and payment on chat.
              </p>
              <a className="btn btn-wa btn-block" href={sent.href} target="_blank" rel="noopener noreferrer">
                <Icon name="wa" />
                Didn&apos;t open? Open WhatsApp again
              </a>
              <Link className="btn btn-outline btn-block" href="/#shop" onClick={() => setOpen(false)}>
                Continue shopping
              </Link>
            </div>
          ) : step === 'details' && lines.length > 0 ? (
            <div className="checkout">
              <div className="fields">
                <label className="full">
                  Full name *
                  <input autoComplete="name" value={d.name} onChange={set('name')} placeholder="e.g. Lakshmi Devi" aria-invalid={!!(tried && errors.name)} />
                  {err('name')}
                </label>
                <label className="full">
                  Mobile number *
                  <span className="tel">
                    <i>+91</i>
                    <input type="tel" inputMode="numeric" autoComplete="tel-national" value={d.phone} onChange={set('phone')} placeholder="10-digit mobile number" maxLength={14} aria-invalid={!!(tried && errors.phone)} />
                  </span>
                  {err('phone')}
                </label>
                <label className="full">
                  House no., street and area *
                  <textarea autoComplete="street-address" value={d.address} onChange={set('address')} placeholder="e.g. 12-3-45, Gandhi Nagar, near Rama temple" aria-invalid={!!(tried && errors.address)} />
                  {err('address')}
                </label>
                <label>
                  Town / city *
                  <input autoComplete="address-level2" value={d.city} onChange={set('city')} placeholder="e.g. Vijayawada" aria-invalid={!!(tried && errors.city)} />
                  {err('city')}
                </label>
                <label>
                  Pincode *
                  <input inputMode="numeric" autoComplete="postal-code" value={d.pincode} onChange={set('pincode')} placeholder="6 digits" aria-invalid={!!(tried && errors.pincode)} />
                  {err('pincode')}
                </label>
                <label className="full">
                  Note for us (optional)
                  <input value={d.notes} onChange={set('notes')} placeholder="e.g. less spicy, call before delivery" />
                </label>
              </div>

              <div className="bill">
                <h3>Bill summary</h3>
                <table>
                  <tbody>
                    {lines.map((l) => {
                      const p = BY_ID[l.id];
                      return (
                        <tr key={`${l.id}-${l.s}`}>
                          <td>
                            {p.name}
                            <small>
                              {sizeLabel(l.s)} × {l.q} @ {rupees(price(p, l.s))}
                            </small>
                          </td>
                          <td>{rupees(lineTotal(l))}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>Total amount ({count} {count === 1 ? 'jar' : 'jars'})</td>
                      <td>{rupees(total)}</td>
                    </tr>
                  </tfoot>
                </table>
                <p className="bill-note">Delivery charges, if any, and payment details are confirmed with you on WhatsApp.</p>
              </div>
            </div>
          ) : lines.length ? (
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
            <div className="tot">
              <span>Total amount</span>
              <b>{rupees(total)}</b>
            </div>
            {step === 'cart' ? (
              <button className="btn btn-primary btn-block" onClick={() => goTo('details')}>
                Continue to delivery details →
              </button>
            ) : (
              <>
                <a
                  className={`btn btn-wa btn-block${valid ? '' : ' is-off'}`}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!valid) {
                      e.preventDefault();
                      setTried(true);
                      setTimeout(() => document.querySelector('.ferr')?.closest('label')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 30);
                      return;
                    }
                    // WhatsApp opens in a new tab with the order; then empty the cart here.
                    setSent({ href, total, jars: count });
                    setTried(false);
                    setTimeout(() => {
                      clear();
                      setStep('cart');
                    }, 300);
                  }}
                >
                  <Icon name="wa" />
                  Place order on WhatsApp
                </a>
                <p className="note">WhatsApp opens with your full order and bill. Just tap send.</p>
              </>
            )}
          </div>
        )}
      </aside>
      <div className={`toast${open ? ' top' : ''}`} hidden={!toast} role="status">
        {toast}
      </div>
    </>
  );
}
