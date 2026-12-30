# Saudaghar

Kirana aur supermarket ki website: https://saudagharwholesale.in

- `public/` poori website. Order WhatsApp message ban kar dukaan ko jaata hai.
- `worker/` Razorpay ka chhota server. Total yahin dobara jodta hai aur payment ki tasdeeq karta hai.

## Shuru karne se pehle

1. `public/js/config.js` mein WhatsApp number, pata, phone, delivery charge aur pincode bharein.
2. `public/js/products.js` mein apne daam likhein. Abhi ke daam namune ke hain.
3. `public/images/` ki photos dusri websites aur companies ki hain. Apni photo lagayein ya unse ijazat lein.

## Roz ke kaam

- **Daam badalna:** `public/js/products.js` mein `daam` (packet) ya `rate` (1 kilo, khuli cheez) badlein.
- **Cheez khatam:** us line mein `khatam: true` jodein.
- **Nayi cheez:** ek line copy karein, naya `id` dein aur photo `public/images/<id>.webp` naam se rakhein.
- **Offer:** `mrp` mein purana daam likhein.

## Website live karna (Cloudflare)

1. cloudflare.com par account banayein. **Workers & Pages > Create > Import a repository** se yeh repo aur `main` branch chunein.
   Worker ka naam `sauda-ghar` hi rakhein (`wrangler.jsonc` jaisa), warna build fail hogi. Build command khaali, deploy command `npx wrangler deploy`.
2. Bane hue Worker mein **Settings > Variables and Secrets** par yeh do **Secret** jodein:
   `RAZORPAY_KEY_ID` aur `RAZORPAY_KEY_SECRET`. Pehle Razorpay ke **Test Mode** wali key lagayein.
   Secret kabhi code, chat ya WhatsApp mein na likhein.
3. Cloudflare mein **Add a domain** se `saudagharwholesale.in` jodein (Free plan). Do nameserver milenge.
4. GoDaddy mein domain ke **DNS > Nameservers > Change** par wohi do nameserver likhein.
5. Domain active hone par Worker ke **Settings > Domains & Routes** mein `saudagharwholesale.in` aur `www.saudagharwholesale.in` jodein.
6. Test payment kar ke dekhein. Phir Razorpay ki **Live** key se dono secret badal dein.

Key na ho to online option apne aap chhup jaata hai, cash aur UPI wale order chalte rehte hain.
Razorpay mein **automatic capture** chalu rakhein.

## Online order dekhna

Online payment ka asli saboot Razorpay Dashboard hai, WhatsApp message nahin. Har payment ke **Notes** mein order number,
pata aur saman likha hota hai. Saman bhejne se pehle wahan dekh lein.

## Apne computer par chalana

`npm install`, phir `.dev.vars` file mein dono test key likh kar `npm run dev`.

## Jo abhi nahin hai

Admin login, stock ki ginti, aur Cash wale orders ka record server par. Cash order ka total WhatsApp par dekh kar pakka karein.
