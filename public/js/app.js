// Poori website ka code. Saman products.js mein aur dukaan ki jaankari config.js mein badlein.
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rs = n => '₹' + (Math.round(n * 100) / 100).toLocaleString('en-IN');
const icon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const photo = id => `images/${id}.webp`;
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };

/* ---------- saman aur daam ---------- */
const { WAZAN, by, cost, wt, size, saaf, mob, CHECK, ...H } = hisaab(SHOP, PRODUCTS);
const mrp = (p, g) => p.mrp ? (p.khula ? p.mrp * g / 1000 : p.mrp) : 0;
const off = p => p.mrp ? Math.round((1 - (p.khula ? p.rate : p.daam) / p.mrp) * 100) : 0;
const std = p => p.khula ? 500 : 0;
const daam = (p, g) => (mrp(p, g) ? `<s class="mrp"><span class="sr">Purana daam </span>${rs(mrp(p, g))}</s>` : '') + rs(cost(p, g));
const words = p => [p.naam, p.khoj, (p.tags || []).join(' '), CATEGORIES[p.cat].naam, CATEGORIES[p.cat].khoj].join(' ').toLowerCase();

/* ---------- cart: { "id|gram": kitne } ---------- */
let cart = saaf(read('sg-cart', {}));
const lines = () => H.lines(cart), bill = () => H.bill(cart);
function change(k, d) {
  const q = Math.min((cart[k] || 0) + d, 99);
  if (q > 0) cart[k] = q; else delete cart[k];
  save('sg-cart', cart); count();
}
const count = () => { $('#n').textContent = Object.values(cart).reduce((a, q) => a + q, 0) };
const step = (k, p) => `<span class="step"><button data-step="-1" data-k="${k}" aria-label="${esc(p.naam)} ek kam">−</button><b>${cart[k]}</b><button data-step="1" data-k="${k}" aria-label="${esc(p.naam)} ek aur">+</button></span>`;
const buy = (p, g) => { const k = p.id + '|' + g; return p.khatam ? '<span class="khatam">Khatam</span>' : cart[k] ? step(k, p) : `<button class="add" data-step="1" data-k="${k}" aria-label="${esc(p.naam)} add karein">Add</button>` };

let tm;
const say = t => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tm); tm = setTimeout(() => e.hidden = true, 2600) };

/* ---------- hisse jo kai page par hain ---------- */
const card = p => { const g = std(p); return `<article class="card" data-card="${p.id}">${off(p) > 0 ? `<span class="off">${off(p)}% kam</span>` : ''}<img src="${photo(p.id)}" alt="" loading="lazy"><h3><a href="#p-${p.id}">${esc(p.naam)}</a></h3><p>${p.khula ? `${rs(p.rate)} kilo, pack ${wt(g).replace(' ', '&nbsp;')}` : esc(p.pack)}</p><div><span class="pr">${daam(p, g)}</span><span data-buy="${p.id}|${g}">${buy(p, g)}</span></div></article>` };
const grid = l => `<div class="grid">${l.map(card).join('')}</div>`;
const crumb = (...a) => `<nav class="crumb" aria-label="Aap yahan hain"><a href="#home">Home</a>${a.map(([n, h]) => ` / ${h ? `<a href="${h}">${esc(n)}</a>` : esc(n)}`).join('')}</nav>`;
const summary = b => `<div><span>Saman</span><span>${rs(b.saman)}</span></div><div><span>Delivery</span><span>${b.delivery ? rs(b.delivery) : 'Muft'}</span></div><div class="kul"><span>Kul</span><span>${rs(b.kul)}</span></div>`;
const kami = b => SHOP.kamSeKamOrder > b.saman ? SHOP.kamSeKamOrder - b.saman : 0;
const waLink = t => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(t)}`;
const waOk = /^\d{11,15}$/.test(SHOP.whatsapp);
const bhejo = (t, attr = '') => (waOk ? '' : `<p class="warn">Dukaan ka WhatsApp number abhi nahin juda hai. Tab tak message copy kar ke bhejein.</p>`) + `<div class="msg">${esc(t)}</div><div class="acts">${waOk ? `<a class="btn wa" href="${esc(waLink(t))}" target="_blank" rel="noopener" ${attr}>${icon('message-circle')}WhatsApp par bhejein</a>` : ''}<button class="btn ${waOk ? 'alt' : ''}" data-copy ${attr}>Message copy karein</button></div>`;

/* ---------- home ---------- */
const SLIDES = [
  ['banner-1', 'width:46%;left:auto;right:3%;color:#fff', 'Antonio', '#109d58', 'Qudrat ka asli swaad', 'Khajur, anjeer aur beej, seedha aapke ghar', 'mewa'],
  ['banner-2', 'width:44%;left:26%;color:#c92f16', 'Roboto Slab', '#fffdf3', 'Khushboodar sabut masale', 'Laung, kesar aur garam masala', 'masala'],
  ['banner-3', 'width:38%;left:31%;color:#f7ecd6', 'Yellowtail', '#5b3f0a', 'Naye akhrot', 'Chhilke ke saath, tol kar', 'akhrot'],
  ['banner-4', 'width:36%;left:42%;color:#5f6200', 'Poppins', '#fff6ee', 'Sookhe anjeer', 'Narm aur meethe', 'anjeer']];
const round = (f, l) => l.map(t => `<a href="#cat-${t}"><img src="${photo(f + t)}" alt="">${title(t)}</a>`).join('');
const title = t => CATEGORIES[t]?.naam || t[0].toUpperCase() + t.slice(1).replace('-', ' ');
const tile = (to, img, n, pk) => `<a href="#cat-${to}"><img class="${pk ? 'pk' : ''}" src="${photo(img)}" alt="" loading="lazy"><span>${n}</span></a>`;
function home() {
  const rates = PRODUCTS.filter(p => p.cat === 'mewa' && !p.khatam).slice(0, 10);
  return `<div class="blk w"><span>${icon('truck')}${rs(SHOP.muftDeliverySe)} se upar delivery muft</span><span>Order karein seedha WhatsApp par</span></div>
<section class="car" aria-label="Khaas saman"><div class="row sl" id="sl" tabindex="0">${SLIDES.map(([i, s, f, b, h, t, c], n) => `<div class="slide" style="--b:${b}"><img src="${photo(i)}" alt=""><div style="${s}"><${n ? 'h2' : 'h1'} style="font-family:'${f}'${f === 'Yellowtail' ? ',cursive;font-weight:400' : ',sans-serif'}">${h}</${n ? 'h2' : 'h1'}><p>${t}</p><a href="#cat-${c}">Abhi dekhein</a></div></div>`).join('')}</div>
<button class="ar" style="left:0" data-slide="-1" aria-label="Pichla banner">${icon('chevron-left')}</button><button class="ar" style="right:0" data-slide="1" aria-label="Agla banner">${icon('chevron-right')}</button><div class="dots">${SLIDES.map((_, i) => `<button data-dot="${i}" aria-label="Banner ${i + 1}" aria-current="${!i}"></button>`).join('')}</div></section>
<nav class="row rounds w" aria-label="Mewa aur masala">${round('gol-', ['khajur', 'badam', 'kaju', 'akhrot', 'pista', 'anjeer', 'kishmish', 'beej', 'sookhe-phal', 'makhana', 'chuara', 'khopra', 'kesar', 'masala'])}</nav>
<section class="w"><h2 class="h">Category se chunein</h2><div class="tiles">${[['khajur', 'saudi-khajur', 'Khajur'], ['badam', 'badam-giri', 'Badam giri'], ['pista', 'pista', 'Pista'], ['kaju', 'kaju', 'Kaju'], ['anjeer', 'anjeer', 'Anjeer']].map(a => tile(...a)).join('')}${Object.entries(CATEGORIES).filter(([k]) => k !== 'mewa').map(([k, c]) => tile(k, c.photo, c.naam, 1)).join('')}</div><a class="all" href="#cat-sab">Poora saman ${icon('arrow-right')}</a></section>
<section class="rate w"><h2 class="h">Aaj ke rate</h2>${grid(rates)}<a class="all" href="#cat-mewa">Saara mewa ${icon('arrow-right')}</a></section>
<ul class="grn w"><li>${icon('clipboard-check')}Order se pehle rate saaf</li><li>${icon('scale')}Khula saman, apna wazan</li><li>${icon('package')}Thok aur khudra dono</li><li>${icon('message-circle')}WhatsApp par baat</li></ul>
<section class="jr w"><h2>Order kaise karein</h2><p>Sirf teen aasaan kadam</p><ol><li><span>${icon('book-open-check')}</span><h3>Chunein</h3><p>Cheez aur wazan pasand karein</p></li><li><span>${icon('message-circle')}</span><h3>WhatsApp par bhejein</h3><p>Pata likhein, order bhej dein</p></li><li><span>${icon('package-check')}</span><h3>Ghar par lein</h3><p>Saman milne par payment karein</p></li></ol></section>
<section class="pay w"><h2>Payment ke tareeqe</h2><p>${SHOP.payment.map(esc).join(' · ')}<span data-online hidden> · Online: UPI, card, netbanking</span></p></section>
<section class="app w"><div><h2>Dukaan ya hotel ke liye saman chahiye?</h2><p>Apni list aur wazan bhej dein. Thok ka rate hum WhatsApp par batayenge.</p></div><a class="btn alt" href="#thok">Thok rate poochhein</a></section>
<section class="w"><h2 class="h" style="text-align:center">Mewa pasand karein</h2><div class="row rounds one">${round('daana-', ['kesar', 'kaju', 'akhrot', 'pista', 'badam', 'anjeer', 'khajur'])}</div></section>
<section class="fb"><img src="${photo('katoriyan')}" alt="Lakdi ki katoriyon mein badam, akhrot, kaju aur pista" loading="lazy"><div><h2>Accha saman, saaf hisaab</h2><p>Khule saman ka rate kilo mein likha hai.</p><p>Delivery ka charge cart mein pehle hi dikhta hai.</p></div></section>`;
}
let cur = 0;
const slide = n => { cur = (n + SLIDES.length) % SLIDES.length; const s = $('#sl'); s.scrollTo({ left: cur * s.clientWidth, behavior: 'smooth' }) };
function homeReady() { if (location.protocol.startsWith('http')) api('online').then(j => { const e = $('[data-online]'); if (e) e.hidden = !j.on }, () => {}); cur = 0; const s = $('#sl'); s.addEventListener('scroll', () => { cur = Math.round(s.scrollLeft / s.clientWidth); $$('[data-dot]').forEach((d, i) => d.setAttribute('aria-current', i === cur)) }) }

/* ---------- list aur search ---------- */
let sort = '', q = '';
const SORT = { '': 'Hamari pasand', kam: 'Daam: kam se zyada', zyada: 'Daam: zyada se kam', offer: 'Sabse zyada offer' };
const sorted = l => { const v = p => cost(p, std(p)); return sort === 'kam' ? l.sort((a, b) => v(a) - v(b)) : sort === 'zyada' ? l.sort((a, b) => v(b) - v(a)) : sort === 'offer' ? l.sort((a, b) => off(b) - off(a)) : l };
const list = (h, l, active) => `<div class="page w">${crumb([h])}<h1>${esc(h)}</h1><nav class="row chips" aria-label="Category">${[['sab', 'Poora saman'], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.naam])].map(([k, n]) => `<a href="#cat-${k}" ${k === active ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>${l.length ? `<div class="bar"><span>${l.length} ${l.length === 1 ? 'cheez' : 'cheezein'}</span><label>Tarteeb <select id="sort">${Object.entries(SORT).map(([k, n]) => `<option value="${k}" ${k === sort ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>${grid(sorted([...l]))}` : `<div class="empty"><h2>Yeh cheez nahin mili</h2><p>“badam”, “atta” ya “sabun” likh kar dekhein.</p><a class="btn" href="#cat-sab">Poora saman dekhein</a></div>`}</div>`;
const inCat = t => t === 'sab' ? PRODUCTS : CATEGORIES[t] ? PRODUCTS.filter(p => p.cat === t) : PRODUCTS.filter(p => p.tags?.includes(t));
const search = () => { const ws = q.toLowerCase().trim().split(/\s+/); return PRODUCTS.filter(p => { const t = words(p); return ws.every(w => t.includes(w)) }) };

/* ---------- ek cheez ka page ---------- */
let pick = 0, qty = 1;
const priceBox = p => `<p class="big">${daam(p, pick)}</p><p class="sm">${p.khula ? `${wt(pick)} ka daam, ${rs(p.rate)} kilo ke hisaab se` : esc(p.pack)}</p>`;
function product(p) {
  pick = std(p); qty = 1;
  const same = PRODUCTS.filter(x => x.cat === p.cat && x !== p && !x.khatam).slice(0, 5);
  return `<div class="page w">${crumb([CATEGORIES[p.cat].naam, '#cat-' + p.cat], [p.naam])}<div class="pd"><div class="ph"><img src="${photo(p.id)}" alt="${esc(p.naam)}"></div><div><h1>${esc(p.naam)}</h1><div id="pb" aria-live="polite">${priceBox(p)}</div>
${p.khula ? `<fieldset><legend>Wazan chunein</legend><div class="sizes">${WAZAN.map(g => `<label><input type="radio" name="wazan" value="${g}" ${g === pick ? 'checked' : ''}><span>${wt(g)}</span></label>`).join('')}</div></fieldset>` : ''}
${p.khatam ? '<p class="warn">Yeh cheez abhi khatam hai.</p>' : `<div class="do"><span class="step"><button data-qty="-1" aria-label="Ek kam">−</button><b id="qty">1</b><button data-qty="1" aria-label="Ek aur">+</button></span><button class="btn" data-put="${p.id}">${icon('shopping-cart')}Cart mein daalein</button></div>`}
<ul class="fx"><li>${icon('truck')}<span>${rs(SHOP.muftDeliverySe)} se upar delivery muft, warna ${rs(SHOP.deliveryCharge)}</span></li><li>${icon('wallet')}<span>${SHOP.payment.map(esc).join(' ya ')}</span></li>${p.khula ? `<li>${icon('scale')}<span>5 kilo se zyada chahiye? <a class="link" href="#thok">Thok rate poochhein</a></span></li>` : ''}</ul></div></div>
${same.length ? `<h2 class="h">Isi category se</h2>${grid(same)}` : ''}</div>`;
}

/* ---------- cart ---------- */
function cartPage() {
  const L = lines(), b = bill(), k = kami(b);
  if (!L.length) return `<div class="page w"><div class="empty"><h1>Cart khaali hai</h1><p>Saman chunein, yahan jud jayega.</p><a class="btn" href="#cat-sab">Saman dekhein</a></div></div>`;
  return `<div class="page w">${crumb(['Cart'])}<h1>Aapka cart</h1><div class="two"><div class="box">${L.map(l => `<div class="ln"><img src="${photo(l.p.id)}" alt=""><div><a href="#p-${l.p.id}">${esc(l.p.naam)}</a><small>${esc(size(l.p, l.g))}, ${rs(cost(l.p, l.g))}</small><button class="rm" data-rm="${l.k}" aria-label="${esc(l.p.naam)} hatayein">Hatayein</button></div>${step(l.k, l.p)}<b>${rs(l.kul)}</b></div>`).join('')}</div>
<aside class="box sum sticky"><h2>Hisaab</h2>${b.delivery ? `<p>${rs(SHOP.muftDeliverySe - b.saman)} ka saman aur lein, delivery muft ho jayegi.</p>` : ''}${summary(b)}${k ? `<p class="warn">Kam se kam ${rs(SHOP.kamSeKamOrder)} ka order lagta hai. ${rs(k)} ka saman aur lein.</p>` : '<a class="btn" href="#checkout">Aage badhein</a>'}<a class="btn alt" href="#cat-sab">Aur saman lein</a></aside></div></div>`;
}

/* ---------- checkout ---------- */
const field = (id, n, attr, v = '', area) => `<label class="f"><span>${n}</span>${area ? `<textarea id="${id}" name="${id}" ${attr} aria-describedby="e-${id}">${esc(v)}</textarea>` : `<input id="${id}" name="${id}" ${attr} value="${esc(v)}" aria-describedby="e-${id}">`}<span class="err" id="e-${id}"></span></label>`;
function checkout() {
  const L = lines(), b = bill(), a = read('sg-pata', {});
  if (!L.length || kami(b)) return cartPage();
  return `<div class="page w">${crumb(['Cart', '#cart'], ['Checkout'])}<h1>Kahan bhejna hai?</h1><div class="two"><form class="box" id="co" novalidate>
<div class="pair">${field('naam', 'Aapka naam', 'autocomplete="name" maxlength="60"', a.naam)}${field('mobile', 'Mobile number', 'type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="20"', a.mobile)}</div>
${field('pata', 'Ghar ka poora pata', 'autocomplete="street-address" maxlength="300" placeholder="Makaan number, gali, mohalla, paas ki pehchaan"', a.pata, 1)}
<div class="pair">${field('shehar', 'Shehar', 'autocomplete="address-level2" maxlength="60"', a.shehar)}${field('pincode', 'Pincode', 'inputmode="numeric" autocomplete="postal-code" maxlength="6"', a.pincode)}</div>
<fieldset><legend>Payment kaise karenge?</legend><div class="sizes" id="pay">${SHOP.payment.map((x, i) => `<label><input type="radio" name="payment" value="${i}" ${i ? '' : 'checked'}><span>${esc(x)}</span></label>`).join('')}</div></fieldset>
${field('note', 'Dukaan ke liye koi baat (zaroori nahin)', 'maxlength="300"', '', 1)}
<p class="err" id="e-co" role="alert"></p><button class="btn">Order taiyaar karein</button></form>
<aside class="box sum sticky"><h2>Aapka order</h2>${L.map(l => `<div><span>${esc(l.p.naam)}, ${esc(size(l.p, l.g))} × ${l.q}</span><span>${rs(l.kul)}</span></div>`).join('')}<div class="kul" style="font-size:16px;font-weight:400"><span>Saman</span><span>${rs(b.saman)}</span></div>${summary(b).replace(/^<div>.*?<\/div>/, '')}</aside></div></div>`;
}
function valid(form) {
  let first;
  for (const e of $$('input,textarea', form)) {
    if (!CHECK[e.name]) continue;
    const m = CHECK[e.name](e.value.trim()); $('#e-' + e.id).textContent = m; e.setAttribute('aria-invalid', !!m); if (m) first ??= e;
  }
  first?.focus(); return !first;
}
const orders = () => read('sg-orders', []);
const api = async (path, body) => {
  const x = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {});
  const j = await x.json(); if (!x.ok) throw Error(j.error); return j;
};
async function checkoutReady() {
  const on = location.protocol.startsWith('http') && await api('online').then(j => j.on, () => false), f = $('#pay');
  if (on && f) f.insertAdjacentHTML('afterbegin', '<label><input type="radio" name="payment" value="online"><span>Abhi online: UPI, card, netbanking</span></label>');
}
const put = o => save('sg-orders', [o, ...orders().filter(x => x.no !== o.no)].sort((a, b) => b.din - a.din).slice(0, 30));
async function placeOrder(form) {
  const v = Object.fromEntries([...new FormData(form)].map(([k, x]) => [k, x.trim()])), b = bill(), d = new Date(), online = v.payment === 'online';
  v.mobile = mob(v.mobile);
  const no = `SG${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, 0)}${String(d.getDate()).padStart(2, 0)}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X')}`;
  const L = lines(), text = [`Naya order ${no}`, '', ...L.map((l, i) => `${i + 1}. ${l.p.naam}, ${size(l.p, l.g)} x ${l.q} = ${rs(l.kul)}`), '', `Saman: ${rs(b.saman)}`, `Delivery: ${b.delivery ? rs(b.delivery) : 'Muft'}`, `Kul: ${rs(b.kul)}`, `Payment: ${online ? 'Online' : SHOP.payment[v.payment]}`, '', `Naam: ${v.naam}`, `Mobile: ${v.mobile}`, `Pata: ${v.pata}, ${v.shehar} ${v.pincode}`, ...(v.note ? [`Note: ${v.note}`] : [])].join('\n');
  save('sg-pata', { naam: v.naam, mobile: v.mobile, pata: v.pata, shehar: v.shehar, pincode: v.pincode });
  const o = { no, din: d.getTime(), kul: b.kul, cart: { ...cart }, text, bheja: false };
  if (online) {
    const btn = $('.btn', form), err = $('#e-co'); err.textContent = ''; btn.disabled = true; btn.textContent = 'Payment khul rahi hai...';
    try { o.rzp = await api('order', { no, cart, amount: Math.round(b.kul * 100), customer: { naam: v.naam, mobile: v.mobile, pata: v.pata, shehar: v.shehar, pincode: v.pincode, note: v.note } }); o.kaun = { name: v.naam, contact: '+91' + v.mobile } }
    catch (e) { err.textContent = e instanceof TypeError ? 'Internet nahin chal raha. Dobara koshish karein.' : e.message; btn.disabled = false; btn.textContent = 'Order taiyaar karein'; return }
  }
  last = o; put(o); location.hash = 'order-' + no;
  if (online) pay(o);
}
let last;
const findOrder = no => orders().find(o => o.no === no) || (last?.no === no ? last : null);
const emptyIfSame = o => { if (JSON.stringify(o.cart) === JSON.stringify(cart)) { cart = {}; save('sg-cart', cart); count() } };

/* online payment */
const script = () => window.Razorpay ? Promise.resolve() : new Promise((ok, no) => { const e = document.createElement('script'); e.src = 'https://checkout.razorpay.com/v1/checkout.js'; e.onload = ok; e.onerror = () => { e.remove(); no() }; document.head.append(e) });
async function pay(o) {
  try { await script() } catch { return say('Payment page nahin khula. Internet dekh kar dobara koshish karein.') }
  new Razorpay({
    key: o.rzp.key, order_id: o.rzp.id, amount: o.rzp.amount, currency: 'INR', name: SHOP.naam, description: 'Order ' + o.no, prefill: o.kaun, theme: { color: '#8b1a1a' },
    handler: x => check(o.no, { payment: x.razorpay_payment_id, signature: x.razorpay_signature }),
    modal: { ondismiss: () => check(o.no) },
  }).open();
}
async function check(no, proof, tell = true) {
  const o = findOrder(no); if (!o?.rzp || o.paid) return;
  let r; try { r = await api('check', { order: o.rzp.id, ...proof }) } catch { if (tell) say('Payment ki khabar abhi nahin mili. Thodi der baad check karein.'); return }
  if (r.paid) { $('#toast').hidden = true; o.paid = true; o.text = o.text.replace('Payment: Online', `Payment: Online ho gayi, Razorpay ${proof?.payment || o.rzp.id}`); last = o; put(o); emptyIfSame(o); if (location.hash === '#order-' + no) route() }
  else if (tell) say('Payment abhi poori nahin hui.');
}
function orderPage(o) {
  const c = crumb(['Mere orders', '#orders'], [o.no]);
  if (o.rzp && !o.paid) return `<div class="page w">${c}<div class="txt"><h1>Payment baaki hai</h1><p>Order ${esc(o.no)}, kul ${rs(o.kul)}. Payment hone ke baad hi order dukaan ko jayega.</p><p>Paise kat gaye hain to dobara payment na karein, pehle check karein.</p><p class="acts"><button class="btn" data-pay="${esc(o.no)}">Payment karein</button><button class="btn alt" data-check="${esc(o.no)}">Payment check karein</button></p></div></div>`;
  return `<div class="page w">${c}<div class="txt"><h1>${o.paid ? 'Payment mil gayi, shukriya!' : o.bheja ? 'Order ' + esc(o.no) : 'Bas ek kadam aur'}</h1><p>${o.paid ? `${rs(o.kul)} mil gaye. Ab yeh message dukaan ko bhej dein, taake delivery ka waqt tay ho sake.` : o.bheja ? 'Dukaan se WhatsApp par jawab aane par order pakka hoga. Message nahin gaya ho to dobara bhej sakte hain.' : 'Aapka order taiyaar hai, magar abhi dukaan tak nahin pahuncha. Neeche wala message bhejein.'}</p>${bhejo(o.text, `data-sent="${esc(o.no)}"`)}</div></div>`;
}
function sent(no) {
  const o = findOrder(no); if (!o || o.bheja) return;
  o.bheja = true; put(o); emptyIfSame(o);
  setTimeout(() => { if (location.hash === '#order-' + no) $('.page h1').textContent = 'Shukriya! Order ' + no }, 300);
}
function ordersPage() {
  const O = orders();
  return `<div class="page w">${crumb(['Mere orders'])}<h1>Mere orders</h1>${O.length ? `<div class="txt">${O.map(o => `<article class="box ord"><header><h2>${esc(o.no)}</h2><b>${rs(o.kul)}</b></header><p>${new Date(o.din).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}, ${Object.values(o.cart).reduce((a, n) => a + n, 0)} cheezein. ${o.paid ? 'Online payment ho gayi.' : o.rzp ? '<strong>Payment baaki hai.</strong>' : o.bheja ? 'Message banaya ja chuka hai.' : '<strong>Abhi bheja nahin.</strong>'}</p><div class="acts"><a class="btn alt" href="#order-${esc(o.no)}">Order kholein</a><button class="btn" data-again="${esc(o.no)}">Phir se mangwayein</button></div></article>`).join('')}<p>Yeh list sirf isi phone ya computer par dikhti hai.</p></div>` : `<div class="empty"><p>Abhi tak koi order nahin.</p><a class="btn" href="#cat-sab">Saman dekhein</a></div>`}</div>`;
}

/* ---------- thok aur jaankari ---------- */
const thok = () => `<div class="page w">${crumb(['Thok order'])}<h1>Thok rate poochhein</h1><form class="box txt" id="tf" novalidate>${field('list', 'Kya aur kitna chahiye?', 'maxlength="1000" placeholder="Badam giri 25 kilo, Kaju 10 kilo"', '', 1)}<div class="pair">${field('naam', 'Aapka naam', 'autocomplete="name" maxlength="60"', read('sg-pata', {}).naam)}${field('mobile', 'Mobile number', 'type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="20"', read('sg-pata', {}).mobile)}</div>${field('shehar', 'Shehar', 'autocomplete="address-level2" maxlength="60"', read('sg-pata', {}).shehar)}<button class="btn">Message banayein</button></form><div class="txt" id="to" tabindex="-1"></div></div>`;
const contact = () => [['Pata', SHOP.pata], ['Phone', SHOP.phone], ['WhatsApp', waOk ? '+' + SHOP.whatsapp : ''], ['Email', SHOP.email], ['Dukaan ka waqt', SHOP.waqt], ['FSSAI licence', SHOP.fssai], ['GSTIN', SHOP.gstin]].filter(x => x[1]);
const INFO = {
  sampark: ['Sampark', () => contact().map(([n, v]) => `<h2>${n}</h2><p>${esc(v)}</p>`).join('') || '<p>Dukaan ki jaankari jald yahan aayegi.</p>'],
  delivery: ['Delivery', () => `<p>${rs(SHOP.muftDeliverySe)} ya us se upar ke order par delivery muft hai. Us se kam par ${rs(SHOP.deliveryCharge)} lagte hain.</p>${SHOP.kamSeKamOrder ? `<p>Kam se kam order ${rs(SHOP.kamSeKamOrder)} ka hota hai.</p>` : ''}<p>${SHOP.pincodes.length ? 'Hum in pincode par delivery karte hain: ' + SHOP.pincodes.map(esc).join(', ') + '.' : 'Aapke ilaqe mein delivery aur uska waqt hum WhatsApp par pakka karenge.'}</p>`],
  wapsi: ['Saman wapsi', () => `<p>${esc(SHOP.wapsi) || 'Wapsi ke asool jald yahan aayenge. Tab tak order se pehle dukaan se poochh lein.'}</p>`],
  hum: ['Hamare baare mein', () => `<p>${esc(SHOP.bareMein) || `${esc(SHOP.naam)} kirana aur supermarket hai. Mewa, masala, atta, chawal, tel, nashta aur ghar ka saman thok aur khudra dono mein milta hai.`}</p>`],
  sharten: ['Sharten', () => `<p>Website par likhe daam rupaye mein hain aur badal sakte hain. Aapke order par wahi daam lagega jo order karte waqt dikha.</p><p>Cash ya UPI wala order tab pakka hota hai jab dukaan WhatsApp par haan kare. Online payment Razorpay ke zariye hoti hai.</p><p>Delivery ke charge <a class="link" href="#delivery">Delivery</a> par aur wapsi ke asool <a class="link" href="#wapsi">Saman wapsi</a> par hain.</p>${SHOP.sharten ? `<p>${esc(SHOP.sharten)}</p>` : ''}`],
  privacy: ['Privacy', () => `<p>Aapka cart, pata aur purane orders sirf aapke phone ya computer ke browser mein rehte hain. Yeh website unhe kisi server par save nahin karti.</p><p>Jab aap order WhatsApp par bhejte hain, tab aapka naam, mobile, pata aur order dukaan ko WhatsApp ke zariye milta hai.</p><p>Online payment Razorpay ke zariye hoti hai. Us waqt aapka naam, mobile, pata aur order Razorpay ko bhi jaata hai. Card ya bank ki jaankari hamare paas nahin aati.</p><p>Website ke akshar (fonts) Google se aate hain, isliye aapka browser Google se judta hai.</p><h2>Apni jaankari mitayein</h2><p>Is browser se cart, pata aur orders hatane ke liye button dabayein.</p><p><button class="btn alt" data-wipe>Meri jaankari mitayein</button></p>`],
};
const info = ([h, f]) => `<div class="page w">${crumb([h])}<div class="txt"><h1>${h}</h1>${f()}</div></div>`;

/* ---------- kaun sa page ---------- */
function route(focus = true) {
  let r; try { r = decodeURIComponent(location.hash.slice(1)) } catch { r = '' }
  const cat = r.startsWith('cat-') ? r.slice(4) : '', p = r.startsWith('p-') ? by.get(r.slice(2)) : null, o = r.startsWith('order-') ? findOrder(r.slice(6)) : null;
  if (r !== 'khoj') { q = ''; $('#q').value = '' }
  let h = '', t = '';
  if (cat && inCat(cat).length) { t = cat === 'sab' ? 'Poora saman' : title(cat); h = list(t, inCat(cat), CATEGORIES[cat] || cat === 'sab' ? cat : 'mewa') }
  else if (r === 'khoj' && q.trim()) { t = `“${q.trim()}”`; h = list(t, search()) }
  else if (p) { t = p.naam; h = product(p) }
  else if (o) { t = 'Order ' + o.no; h = orderPage(o) }
  else if (r === 'cart') { t = 'Cart'; h = cartPage() }
  else if (r === 'checkout') { t = 'Checkout'; h = checkout() }
  else if (r === 'orders') { t = 'Mere orders'; h = ordersPage() }
  else if (r === 'thok') { t = 'Thok order'; h = thok() }
  else if (Object.hasOwn(INFO, r)) { t = INFO[r][0]; h = info(INFO[r]) }
  else h = home();
  const m = $('#main'); m.innerHTML = h; if ($('#sl')) homeReady(); if ($('#co')) checkoutReady(); if (o?.rzp && !o.paid) check(o.no, null, false);
  const on = $('.chips [aria-current]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - on.parentElement.offsetLeft - 16;
  document.title = (t ? t + ' | ' : '') + SHOP.naam + (t ? '' : ' kirana aur supermarket');
  $$('.head nav a').forEach(a => a.getAttribute('href') === '#' + r ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (focus) { scrollTo(0, 0); m.focus({ preventScroll: true }) }
}
addEventListener('hashchange', () => route(!(location.hash === '#khoj')));

/* ---------- clicks aur typing ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.step) {
    const k = d.k, [id, g] = k.split('|'), was = cart[k]; change(k, +d.step);
    if (location.hash === '#cart') { route(false); ($(`.ln [data-k="${k}"][data-step="${d.step}"]`) || $('#main')).focus({ preventScroll: true }) }
    else { const s = $(`[data-buy="${k}"]`); s.innerHTML = buy(by.get(id), +g); (s.querySelector(`[data-step="${d.step}"]`) || s.querySelector('button')).focus() }
    if (!was) say(by.get(id).naam + ' cart mein aa gaya');
  }
  if (d.rm) { change(d.rm, -99); route(false); $('#main').focus({ preventScroll: true }) }
  if (d.qty) { qty = Math.max(1, Math.min(99, qty + +d.qty)); $('#qty').textContent = qty }
  if (d.put) { change(d.put + '|' + pick, qty); const s = $(`[data-buy="${d.put}|${pick}"]`); if (s) s.innerHTML = buy(by.get(d.put), pick); say(`${by.get(d.put).naam}, ${size(by.get(d.put), pick)} × ${qty} cart mein aa gaya`) }
  if (d.pay) pay(findOrder(d.pay));
  if (d.check) check(d.check);
  if (d.slide) slide(cur + +d.slide);
  if (d.dot) slide(+d.dot);
  if ('copy' in d) { const m = $('.msg'); (navigator.clipboard?.writeText(m.textContent) ?? Promise.reject()).then(() => { say('Message copy ho gaya'); if (d.sent) sent(d.sent) }, () => { getSelection().selectAllChildren(m); say('Copy nahin hua. Message chun liya hai, khud copy karein.') }) }
  else if (d.sent) sent(d.sent);
  if (d.again) { const o = findOrder(d.again); let miss = 0; for (const [k, n] of Object.entries(o.cart)) { const p = by.get(k.split('|')[0]); p && !p.khatam ? change(k, n) : miss++ } location.hash = 'cart'; if (miss) say(miss + ' cheez ab nahin milti, baaki cart mein hain') }
  if ('wipe' in d) { try { ['sg-cart', 'sg-pata', 'sg-orders'].forEach(k => localStorage.removeItem(k)) } catch {} cart = {}; last = null; count(); say('Jaankari mit gayi') }
});
document.addEventListener('change', e => {
  if (e.target.id === 'sort') { sort = e.target.value; route(false); $('#sort').focus() }
  if (e.target.name === 'wazan') { pick = +e.target.value; $('#pb').innerHTML = priceBox(by.get(location.hash.slice(3))) }
});
$('#q').addEventListener('input', e => { q = e.target.value; if (!q.trim()) return; if (location.hash === '#khoj') route(false); else location.hash = 'khoj' });
$('.find').addEventListener('submit', e => { e.preventDefault(); $('#q').blur() });
document.addEventListener('submit', e => {
  const f = e.target; if (f.id !== 'co' && f.id !== 'tf') return; e.preventDefault(); if (!valid(f)) return;
  if (f.id === 'co') return placeOrder(f);
  const v = Object.fromEntries(new FormData(f)), o = $('#to');
  o.innerHTML = bhejo(`Thok rate chahiye\n\n${v.list.trim()}\n\nNaam: ${v.naam.trim()}\nMobile: ${mob(v.mobile)}\nShehar: ${v.shehar.trim()}`); o.focus();
});
document.addEventListener('input', e => { const f = e.target; if (CHECK[f.name] && f.getAttribute('aria-invalid') === 'true') { const m = CHECK[f.name](f.value.trim()); $('#e-' + f.id).textContent = m; f.setAttribute('aria-invalid', !!m) } });

/* ---------- upar aur neeche ---------- */
$$('[data-shop]').forEach(e => e.textContent = SHOP.naam); $('.logo i').textContent = SHOP.naam[0];
$('#fc').innerHTML = contact().slice(0, 5).map(([n, v]) => `<p>${n}: ${esc(v)}</p>`).join('') + '<a href="#sampark">Sampark</a>';
const soc = [['Instagram', SHOP.instagram], ['Facebook', SHOP.facebook], ['YouTube', SHOP.youtube]].filter(x => /^https:\/\//.test(x[1]));
$('#fs').innerHTML = soc.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join(''); $('#fs').parentElement.hidden = !soc.length;
count(); route(false);
}
