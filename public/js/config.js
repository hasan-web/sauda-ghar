// DUKAAN KI SETTING. Website shuru karne se pehle yeh sab bhar dein.
const SHOP = {
  naam: "Saudaghar",

  // Orders isi number par aayenge. Country code ke saath, bina + ya space ke: "919876543210"
  whatsapp: "919052952952",

  // Khaali chhodne par website par nahin dikhega
  phone: "",
  email: "",
  pata: "",
  waqt: "",
  fssai: "",
  gstin: "",
  instagram: "",
  facebook: "",
  youtube: "",

  // Delivery, rupaye mein
  deliveryCharge: 30,
  muftDeliverySe: 499,
  kamSeKamOrder: 0,

  // Jin pincode par delivery hai, jaise ["110025", "110020"]. Khaali matlab har pincode ka order lein.
  pincodes: [],

  // Checkout mein dikhne wale tareeqe. Online (Razorpay) apne aap judta hai jab server par key lagi ho
  payment: ["Cash, saman milne par", "UPI, saman milne par"],

  // Saman wapsi ka asool, apne shabdon mein
  wapsi: "",

  // Zaroori nahin: "Hamare baare mein" aur "Sharten" page par apni baat
  bareMein: "",
  sharten: "",
};

if (typeof module !== "undefined") module.exports = { SHOP };
