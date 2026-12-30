// Daam ka hisaab aur jaanch. Website aur server dono yahi file chalate hain, taake dono ka total ek ho.
function hisaab(SHOP, PRODUCTS) {
  const WAZAN = [250, 500, 1000, 2000, 5000];
  const by = new Map(PRODUCTS.map(p => [p.id, p]));
  const cost = (p, g) => p.khula ? p.rate * g / 1000 : p.daam;
  const wt = g => g < 1000 ? g + ' g' : g / 1000 + ' kg';
  const size = (p, g) => p.khula ? wt(g) : p.pack;

  // { "id|gram": kitne } mein se sirf sahi cheezein rakhta hai
  function saaf(cart) {
    const out = {};
    for (const [k, q] of Object.entries(cart && typeof cart === 'object' ? cart : {})) {
      const [id, g] = k.split('|'), p = by.get(id);
      if (p && !p.khatam && k === `${id}|${+g}` && Number.isInteger(q) && q > 0 && (p.khula ? WAZAN.includes(+g) : +g === 0)) out[k] = Math.min(q, 99);
    }
    return out;
  }
  const lines = cart => Object.entries(cart).map(([k, q]) => { const [id, g] = k.split('|'), p = by.get(id); return { k, q, p, g: +g, kul: q * cost(p, +g) } });
  function bill(cart) {
    const saman = lines(cart).reduce((a, l) => a + l.kul, 0);
    const delivery = !saman || saman >= SHOP.muftDeliverySe ? 0 : SHOP.deliveryCharge;
    return { saman, delivery, kul: saman + delivery };
  }

  const mob = t => t.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  const CHECK = {
    naam: v => v.length > 1 && v.length <= 60 ? '' : 'Apna naam likhein.',
    mobile: v => /^[6-9]\d{9}$/.test(mob(v)) ? '' : '10 number ka sahi mobile number likhein.',
    pata: v => v.length > 9 && v.length <= 300 ? '' : 'Poora pata likhein, taake delivery mein dikkat na ho.',
    shehar: v => v.length > 1 && v.length <= 60 ? '' : 'Shehar ka naam likhein.',
    pincode: v => !/^[1-9]\d{5}$/.test(v) ? '6 number ka sahi pincode likhein.' : SHOP.pincodes.length && !SHOP.pincodes.includes(v) ? 'Is pincode par abhi delivery nahin hai.' : '',
    list: v => v.length > 4 ? '' : 'Saman aur wazan likhein.',
  };
  return { WAZAN, by, cost, wt, size, saaf, lines, bill, mob, CHECK };
}
if (typeof module !== 'undefined') module.exports = { hisaab };
