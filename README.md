# Saudaghar

Kirana aur supermarket ki website. Koi server ya build nahin chahiye: `index.html` browser mein kholein.
Order WhatsApp message ban kar dukaan ko jaata hai.

## Shuru karne se pehle

1. `js/config.js` mein WhatsApp number, pata, phone, delivery charge aur pincode bharein.
2. `js/products.js` mein apne daam likhein. Abhi ke daam namune ke hain.
3. `images/` ki photos dusri websites aur companies ki hain. Apni photo lagayein ya unse ijazat lein.

## Roz ke kaam

- **Daam badalna:** `js/products.js` mein `daam` (packet) ya `rate` (1 kilo, khuli cheez) badlein.
- **Cheez khatam:** us line mein `khatam: true` jodein.
- **Nayi cheez:** ek line copy karein, naya `id` dein aur photo `images/<id>.webp` naam se rakhein.
- **Offer:** `mrp` mein purana daam likhein.

## Jo abhi nahin hai

Online payment, admin login, aur order ka record server par. Daam customer ke browser mein jodte hain,
isliye WhatsApp par order pakka karte waqt kul rakam dekh lein.
