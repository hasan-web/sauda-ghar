// Razorpay ka server hissa. Baaki website public/ se seedhi jaati hai.
// Secret yahan nahin likhna: Cloudflare mein RAZORPAY_KEY_ID aur RAZORPAY_KEY_SECRET banayein.
import config from '../public/js/config.js';
import products from '../public/js/products.js';
import code from '../public/js/hisaab.js';

const { SHOP } = config;
const { saaf, lines, bill, size, mob, CHECK } = code.hisaab(SHOP, products.PRODUCTS);
const RZP = 'https://api.razorpay.com/v1';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const ready = env => Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

async function razorpay(env, path, body) {
  const r = await fetch(RZP + path, {
    method: body ? 'POST' : 'GET',
    headers: { authorization: 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`), 'content-type': 'application/json' },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`Razorpay ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

// Razorpay note: 15 se zyada nahin, har ek 256 akshar tak
function notes(no, v, L) {
  const out = { order: no, naam: v.naam, mobile: v.mobile, pata: v.pata.slice(0, 256), pata_2: v.pata.slice(256), shehar: `${v.shehar} ${v.pincode}`, note: v.note.slice(0, 256) };
  let part = 1, text = '', left = 0;
  for (const l of L) {
    const t = `${l.p.naam} ${size(l.p, l.g)} x${l.q}`;
    if (text && (text + '; ' + t).length > 256) { if (part === 7) { left++; continue } out['saman_' + part++] = text; text = '' }
    text += (text ? '; ' : '') + t;
  }
  if (text) out['saman_' + part] = text;
  if (left) out.aur = `${left} aur cheezein, WhatsApp message dekhein`;
  return Object.fromEntries(Object.entries(out).filter(([, x]) => x));
}

async function createOrder(env, body) {
  if (!ready(env)) return json({ error: 'Online payment abhi chalu nahin hai.' }, 503);
  if (!/^SG\d{6}-[A-Z0-9]{4}$/.test(body?.no)) return json({ error: 'Order number sahi nahin.' }, 400);
  const v = {};
  for (const k of ['naam', 'mobile', 'pata', 'shehar', 'pincode', 'note']) v[k] = String(body.customer?.[k] ?? '').trim();
  for (const k of ['naam', 'mobile', 'pata', 'shehar', 'pincode']) { const e = CHECK[k](v[k]); if (e) return json({ error: e }, 400) }
  v.mobile = mob(v.mobile);
  const cart = saaf(body.cart), b = bill(cart), amount = Math.round(b.kul * 100);
  if (!b.saman || Object.keys(cart).length !== Object.keys(body.cart).length) return json({ error: 'Cart ki koi cheez ab nahin milti. Page dobara khol kar dekhein.' }, 409);
  if (b.saman < SHOP.kamSeKamOrder) return json({ error: `Kam se kam ₹${SHOP.kamSeKamOrder} ka order lagta hai.` }, 400);
  if (body.amount !== amount) return json({ error: 'Daam badal gaye hain. Page dobara khol kar naya total dekhein.' }, 409);
  const o = await razorpay(env, '/orders', { amount, currency: 'INR', receipt: body.no, payment_capture: true, notes: notes(body.no, v, lines(cart)) });
  return json({ id: o.id, amount: o.amount, key: env.RAZORPAY_KEY_ID });
}

async function signed(env, order, payment, signature) {
  if (!/^[0-9a-f]{64}$/.test(signature)) return false;
  const enc = new TextEncoder(), key = await crypto.subtle.importKey('raw', enc.encode(env.RAZORPAY_KEY_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return crypto.subtle.verify('HMAC', key, Uint8Array.from(signature.match(/../g), h => parseInt(h, 16)), enc.encode(`${order}|${payment}`));
}

// Paid tabhi jab Razorpay ka signature sahi ho, ya Razorpay khud order ko "paid" bataye
async function checkOrder(env, body) {
  if (!ready(env)) return json({ error: 'Online payment abhi chalu nahin hai.' }, 503);
  if (!/^order_[A-Za-z0-9]+$/.test(body?.order)) return json({ error: 'Order sahi nahin.' }, 400);
  if (body.payment && await signed(env, body.order, String(body.payment), String(body.signature))) return json({ paid: true });
  return json({ paid: (await razorpay(env, '/orders/' + body.order)).status === 'paid' });
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (pathname === '/api/online' && req.method === 'GET') return json({ on: ready(env) });
    const run = { '/api/order': createOrder, '/api/check': checkOrder }[pathname];
    if (!run) return json({ error: 'Nahin mila.' }, 404);
    if (req.method !== 'POST') return json({ error: 'Sirf POST.' }, 405);
    let body;
    try { const t = await req.text(); if (t.length > 20000) throw 0; body = JSON.parse(t) } catch { return json({ error: 'Request sahi nahin.' }, 400) }
    try { return await run(env, body) } catch (e) { console.error(e.message); return json({ error: 'Payment shuru nahin ho saki. Thodi der baad koshish karein ya cash chunein.' }, 502) }
  },
};
