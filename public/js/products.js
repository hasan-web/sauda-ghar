// SAMAN KI LIST. Har line ek cheez hai.
//   id     alag naam, chhote akshar aur "-" ke saath. Photo bhi isi naam se: images/<id>.webp
//   naam   jo website par dikhega          cat    neeche CATEGORIES mein se koi ek
//   Packet wali cheez:  pack (size) aur daam (rupaye)
//   Khuli cheez:        khula: true aur rate (1 kilo ka rupaye mein)
//   mrp    purana daam, agar offer dikhana ho (khuli cheez mein 1 kilo ka)
//   khatam: true likhne se cheez "Khatam" dikhegi aur order nahin hogi
//   tags aur khoj: search aur category ke liye, zaroori nahin
const CATEGORIES = {
  ration: { naam: "Atta, chawal, dal", photo: "begum-chawal", khoj: "flour rice dal grocery" },
  tel: { naam: "Tel aur ghee", photo: "freedom-sunflower-tel", khoj: "oil ghee" },
  masala: { naam: "Masala", photo: "swastik-lal-mirch-powder", khoj: "spices" },
  doodh: { naam: "Doodh, ande, bread", photo: "masqati-full-fat-doodh", khoj: "milk eggs bread dairy" },
  chai: { naam: "Chai aur coffee", photo: "red-label-chai", khoj: "tea coffee" },
  nashta: { naam: "Nashta", photo: "maggi-masala-noodles", khoj: "snacks biscuit" },
  drinks: { naam: "Thanda aur paani", photo: "maaza", khoj: "cold drink water" },
  mewa: { naam: "Mewa", photo: "kaju", khoj: "dry fruits" },
  safai: { naam: "Ghar ki safai", photo: "surf-excel-quick-wash", khoj: "cleaning detergent" },
  nahana: { naam: "Sabun aur shampoo", photo: "godrej-no-1-sandal-sabun", khoj: "soap shampoo" },
  baby: { naam: "Baby care", photo: "johnsons-baby-powder", khoj: "baby" },
};

const PRODUCTS = [
  // Mewa
  { id: "saudi-khajur", naam: "Saudi khajur", cat: "mewa", pack: "2 kg", daam: 690, tags: ["khajur"], khoj: "dates" },
  { id: "chuara", naam: "Chuara", cat: "mewa", khula: true, rate: 260, tags: ["chuara", "khajur"], khoj: "dates" },
  { id: "badam-giri", naam: "Badam giri", cat: "mewa", khula: true, rate: 1250, tags: ["badam"], khoj: "almond" },
  { id: "kaju", naam: "Kaju", cat: "mewa", khula: true, rate: 910, tags: ["kaju"], khoj: "cashew" },
  { id: "pista", naam: "Pista", cat: "mewa", khula: true, rate: 2649, tags: ["pista"], khoj: "pistachio" },
  { id: "anjeer", naam: "Anjeer", cat: "mewa", khula: true, rate: 1049, tags: ["anjeer"], khoj: "fig" },
  { id: "akhrot", naam: "Akhrot", cat: "mewa", khula: true, rate: 720, tags: ["akhrot"], khoj: "walnut" },
  { id: "kishmish", naam: "Kishmish", cat: "mewa", khula: true, rate: 480, tags: ["kishmish"], khoj: "raisin" },
  { id: "mewa-aur-beej-mix", naam: "Mewa aur beej mix", cat: "mewa", khula: true, rate: 850, tags: ["beej"], khoj: "seeds" },
  { id: "makhana", naam: "Makhana", cat: "mewa", khula: true, rate: 1200, tags: ["makhana"], khoj: "fox nut" },
  { id: "sookhe-phal-ka-mix", naam: "Sookhe phal ka mix", cat: "mewa", khula: true, rate: 640, tags: ["sookhe-phal"] },
  { id: "khopra", naam: "Khopra", cat: "mewa", khula: true, rate: 475, tags: ["khopra"], khoj: "coconut" },
  // Atta, chawal, dal
  { id: "zaffran-chawal", naam: "Zaffran chawal", cat: "ration", khula: true, rate: 80, mrp: 85 },
  { id: "vaishnavi-chawal", naam: "Vaishnavi chawal", cat: "ration", khula: true, rate: 90, mrp: 95 },
  { id: "begum-chawal", naam: "Begum chawal", cat: "ration", khula: true, rate: 90, mrp: 95 },
  { id: "sharbati-atta", naam: "Sharbati atta", cat: "ration", khula: true, rate: 46 },
  { id: "rar-sharbati-atta", naam: "Rar sharbati atta", cat: "ration", pack: "5 kg", daam: 340 },
  { id: "safed-matar", naam: "Safed matar", cat: "ration", khula: true, rate: 68, mrp: 80 },
  { id: "kaccha-chana", naam: "Kaccha chana", cat: "ration", khula: true, rate: 90 },
  { id: "moong-dal", naam: "Moong dal", cat: "ration", khula: true, rate: 128 },
  { id: "tata-namak", naam: "Tata namak", cat: "ration", pack: "1 kg", daam: 32 },
  { id: "pasta", naam: "Pasta", cat: "ration", khula: true, rate: 70, mrp: 80 },
  // Tel aur ghee
  { id: "freedom-sunflower-tel", naam: "Freedom sunflower tel", cat: "tel", pack: "1 L", daam: 180 },
  { id: "fortune-rice-bran-tel", naam: "Fortune rice bran tel", cat: "tel", pack: "1 L", daam: 180 },
  { id: "gold-drop-tel", naam: "Gold Drop tel", cat: "tel", pack: "1 L", daam: 175 },
  { id: "gold-drop-tel-ka-jar", naam: "Gold Drop tel ka jar", cat: "tel", pack: "5 L", daam: 890, mrp: 1188 },
  { id: "masqati-pure-ghee", naam: "Masqati pure ghee", cat: "tel", pack: "500 g", daam: 388, mrp: 400 },
  // Masala
  { id: "kesar", naam: "Kesar", cat: "masala", pack: "1 g", daam: 420, tags: ["kesar"], khoj: "saffron" },
  { id: "laung", naam: "Laung", cat: "masala", khula: true, rate: 1100, khoj: "clove" },
  { id: "sabut-garam-masala", naam: "Sabut garam masala", cat: "masala", khula: true, rate: 900 },
  { id: "swastik-lal-mirch-powder", naam: "Swastik lal mirch powder", cat: "masala", pack: "500 g", daam: 198 },
  { id: "swastik-dhaniya-powder", naam: "Swastik dhaniya powder", cat: "masala", pack: "100 g", daam: 40 },
  { id: "swastik-haldi-powder", naam: "Swastik haldi powder", cat: "masala", pack: "100 g", daam: 43 },
  { id: "sukhi-lal-mirch", naam: "Sukhi lal mirch", cat: "masala", khula: true, rate: 320 },
  { id: "green-chilli-sauce", naam: "Green chilli sauce", cat: "masala", pack: "650 g", daam: 45, mrp: 80 },
  { id: "family-sirka", naam: "Family sirka", cat: "masala", pack: "700 ml", daam: 30, mrp: 45 },
  // Doodh, ande, bread
  { id: "masqati-full-fat-doodh", naam: "Masqati full fat doodh", cat: "doodh", pack: "500 ml", daam: 55 },
  { id: "masqati-low-fat-doodh", naam: "Masqati low fat doodh", cat: "doodh", pack: "500 ml", daam: 35 },
  { id: "good-life-doodh", naam: "Good Life doodh", cat: "doodh", pack: "500 ml", daam: 35, mrp: 38 },
  { id: "ande", naam: "Ande", cat: "doodh", pack: "1 piece", daam: 7.5 },
  { id: "brown-bread", naam: "Brown bread", cat: "doodh", pack: "450 g", daam: 65 },
  { id: "milk-bread", naam: "Milk bread", cat: "doodh", pack: "1 piece", daam: 35, mrp: 40 },
  { id: "nestle-milkmaid", naam: "Nestle Milkmaid", cat: "doodh", pack: "400 g", daam: 139, mrp: 149 },
  // Chai aur coffee
  { id: "red-label-chai", naam: "Red Label chai", cat: "chai", pack: "250 g", daam: 135, mrp: 140 },
  { id: "taj-mahal-chai", naam: "Taj Mahal chai", cat: "chai", pack: "250 g", daam: 190, mrp: 200 },
  { id: "nescafe-classic-coffee", naam: "Nescafe Classic coffee", cat: "chai", pack: "45 g", daam: 225, mrp: 235 },
  { id: "boost", naam: "Boost", cat: "chai", pack: "550 g", daam: 289, mrp: 299 },
  // Nashta
  { id: "maggi-masala-noodles", naam: "Maggi masala noodles", cat: "nashta", pack: "1 piece", daam: 15 },
  { id: "premium-rusk", naam: "Premium rusk", cat: "nashta", pack: "1 piece", daam: 10 },
  { id: "lays-tomato", naam: "Lays tomato", cat: "nashta", pack: "1 piece", daam: 5 },
  { id: "haldiram-aloo-bhujia", naam: "Haldiram aloo bhujia", cat: "nashta", pack: "1 piece", daam: 5 },
  { id: "good-day-biscuit", naam: "Good Day biscuit", cat: "nashta", pack: "1 piece", daam: 5 },
  { id: "monaco-biscuit", naam: "Monaco biscuit", cat: "nashta", pack: "1 piece", daam: 5 },
  { id: "bourbon-biscuit", naam: "Bourbon biscuit", cat: "nashta", pack: "1 piece", daam: 10 },
  { id: "oreo-biscuit", naam: "Oreo biscuit", cat: "nashta", pack: "1 piece", daam: 10 },
  { id: "marie-gold-biscuit", naam: "Marie Gold biscuit", cat: "nashta", pack: "1 piece", daam: 5 },
  { id: "act-ii-popcorn", naam: "Act II popcorn", cat: "nashta", pack: "1 piece", daam: 10 },
  { id: "malabar-paratha", naam: "Malabar paratha", cat: "nashta", pack: "10 pieces", daam: 80, mrp: 131 },
  { id: "kissan-mixed-fruit-jam", naam: "Kissan mixed fruit jam", cat: "nashta", pack: "500 g", daam: 190, mrp: 199 },
  { id: "nutella", naam: "Nutella", cat: "nashta", pack: "180 g", daam: 219, mrp: 225 },
  { id: "shehad-honey", naam: "Shehad (honey)", cat: "nashta", pack: "100 g", daam: 65, mrp: 70 },
  { id: "cadbury-dairy-milk", naam: "Cadbury Dairy Milk", cat: "nashta", pack: "1 piece", daam: 10 },
  // Thanda aur paani
  { id: "thums-up", naam: "Thums Up", cat: "drinks", pack: "2.25 L", daam: 88, mrp: 90 },
  { id: "sprite", naam: "Sprite", cat: "drinks", pack: "2.25 L", daam: 88, mrp: 99 },
  { id: "maaza", naam: "Maaza", cat: "drinks", pack: "1.75 L", daam: 93, mrp: 95 },
  { id: "bisleri-paani", naam: "Bisleri paani", cat: "drinks", pack: "1 L", daam: 20 },
  { id: "tang-mango", naam: "Tang mango", cat: "drinks", pack: "500 g", daam: 140, mrp: 150 },
  // Ghar ki safai
  { id: "surf-excel-quick-wash", naam: "Surf Excel Quick Wash", cat: "safai", pack: "1 kg", daam: 229, mrp: 235 },
  { id: "surf-excel-easy-wash", naam: "Surf Excel Easy Wash", cat: "safai", pack: "500 g", daam: 74, mrp: 79 },
  { id: "tide-powder", naam: "Tide powder", cat: "safai", pack: "500 g", daam: 64, mrp: 70 },
  { id: "surf-excel-matic-liquid", naam: "Surf Excel Matic liquid", cat: "safai", pack: "1 L", daam: 172, mrp: 179 },
  { id: "vim-bar", naam: "Vim bar", cat: "safai", pack: "145 g", daam: 10 },
  { id: "harpic-toilet-cleaner", naam: "Harpic toilet cleaner", cat: "safai", pack: "500 ml", daam: 116, mrp: 120 },
  { id: "lizol-floor-cleaner", naam: "Lizol floor cleaner", cat: "safai", pack: "625 ml", daam: 162, mrp: 169 },
  { id: "colin-glass-cleaner", naam: "Colin glass cleaner", cat: "safai", pack: "500 ml", daam: 106, mrp: 109 },
  { id: "hit-spray", naam: "Hit spray", cat: "safai", pack: "1 piece", daam: 72, mrp: 75 },
  { id: "cycle-agarbatti", naam: "Cycle agarbatti", cat: "safai", pack: "1 pieces", daam: 10 },
  // Sabun aur shampoo
  { id: "godrej-no-1-sandal-sabun", naam: "Godrej No.1 sandal sabun", cat: "nahana", pack: "1 piece", daam: 30, mrp: 35 },
  { id: "santoor-sabun", naam: "Santoor sabun", cat: "nahana", pack: "150 g", daam: 60 },
  { id: "dettol-sabun", naam: "Dettol sabun", cat: "nahana", pack: "150 g", daam: 66 },
  { id: "lux-rose-sabun", naam: "Lux rose sabun", cat: "nahana", pack: "100 g", daam: 33 },
  { id: "dettol-handwash-refill", naam: "Dettol handwash refill", cat: "nahana", pack: "675 ml", daam: 105, mrp: 109 },
  { id: "clinic-plus-shampoo", naam: "Clinic Plus shampoo", cat: "nahana", pack: "16 pieces", daam: 14, mrp: 16 },
  { id: "colgate-strong-teeth", naam: "Colgate Strong Teeth", cat: "nahana", pack: "100 g", daam: 69, mrp: 73 },
  { id: "parachute-nariyal-tel", naam: "Parachute nariyal tel", cat: "nahana", pack: "500 ml", daam: 240, mrp: 250 },
  { id: "vaseline-lotion", naam: "Vaseline lotion", cat: "nahana", pack: "85 ml", daam: 85, mrp: 90 },
  // Baby care
  { id: "johnsons-baby-powder", naam: "Johnson's baby powder", cat: "baby", pack: "100 g", daam: 118, mrp: 125 },
  { id: "johnsons-baby-soap", naam: "Johnson's baby soap", cat: "baby", pack: "75 g", daam: 58, mrp: 62 },
  { id: "cerelac-wheat", naam: "Cerelac wheat", cat: "baby", pack: "300 g", daam: 219, mrp: 230 },
];

if (typeof module !== "undefined") module.exports = { CATEGORIES, PRODUCTS };
