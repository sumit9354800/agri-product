/**
 * PRODUCT CATALOGUE
 * -----------------
 * To add a product: copy one object in `products`, give it a unique `slug`
 * (lowercase, hyphens), pick a `category`, and fill in the fields.
 * The product page, products grid, sitemap and SEO data update automatically.
 *
 * All specifications below are realistic PLACEHOLDERS.
 * Keep `specsConfirmed: false` until the client has checked every value;
 * the site then shows a "Specifications to be confirmed" note on the page.
 */

import { images } from "./images";

export type CategoryId = "rice" | "spices" | "fruits" | "vegetables" | "agro";

export type Category = {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
};

export const categories: Category[] = [
  { id: "rice", name: "Rice", blurb: "Basmati, non-basmati and rice products", image: images.catRice },
  { id: "spices", name: "Spices", blurb: "Whole spices from Kerala and the Western Ghats", image: images.catSpices },
  { id: "fruits", name: "Fresh Fruits", blurb: "Graded, cooled and packed for long journeys", image: images.catFruits },
  { id: "vegetables", name: "Fresh Vegetables", blurb: "Staple vegetables in steady export volumes", image: images.catVegetables },
  { id: "agro", name: "Agro Products", blurb: "Grains, pulses, millets, jaggery, oilseeds and coconut", image: images.catAgro },
];

export type ShippingMode = "Sea (dry container)" | "Sea (reefer)" | "Air freight";

export type ProductSpecs = {
  varieties: string;
  origin: string;
  season: string;
  packaging: string;
  moq: string;
  shelfLife: string;
  port: string;
  shipping: ShippingMode[];
};

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  descriptor: string;
  description: string;
  images: string[];
  specs: ProductSpecs;
  featured?: boolean;
  specsConfirmed: boolean;
};

const CHENNAI = "Chennai / Kamarajar (Ennore), Tamil Nadu";
const TBC = " [to confirm]";

export const products: Product[] = [
  // ---------------- RICE ----------------
  {
    slug: "basmati-rice",
    name: "Basmati Rice",
    category: "rice",
    descriptor: "1121 & 1509, extra-long grain",
    description:
      "Aged long-grain basmati with strong aroma and clean elongation on cooking. Available raw, steam and sella (parboiled) in 1121 and 1509 varieties.",
    images: [images.basmati, images.basmati2],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "1121 Steam, 1121 Sella (Golden/White), 1509 Steam, 1509 Sella",
      origin: "Punjab, Haryana",
      season: "Year-round (new crop Oct – Dec)",
      packaging: "1, 5, 10, 25 kg non-woven / BOPP / jute bags; private label available",
      moq: "1 × 20 ft container (approx. 24 MT)",
      shelfLife: "18–24 months in dry storage",
      port: "Nhava Sheva (JNPT), Mundra" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "non-basmati-white-rice",
    name: "Non-Basmati White Rice",
    category: "rice",
    descriptor: "Sona Masoori, Ponni, IR 64",
    description:
      "Everyday medium and long-grain white rice, machine sorted for uniform grain and low brokens. Suited to retail packs and food service.",
    images: [images.whiteRice],
    specsConfirmed: false,
    specs: {
      varieties: "Sona Masoori, Ponni, IR 64 (5% / 25% broken)",
      origin: "Tamil Nadu, Andhra Pradesh, Karnataka",
      season: "Year-round",
      packaging: "5, 10, 25, 50 kg PP bags",
      moq: "1 × 20 ft container",
      shelfLife: "12–18 months",
      port: CHENNAI + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "parboiled-rice",
    name: "Parboiled Rice",
    category: "rice",
    descriptor: "Golden and white sella",
    description:
      "Rice partially boiled in the husk for firmer grains that stay separate on cooking. Popular across Africa and the Middle East.",
    images: [images.parboiled],
    specsConfirmed: false,
    specs: {
      varieties: "IR 64 Parboiled, Ponni Boiled, Swarna (5% / 25% broken)",
      origin: "Tamil Nadu, Andhra Pradesh, West Bengal",
      season: "Year-round",
      packaging: "25, 50 kg PP bags",
      moq: "1 × 20 ft container",
      shelfLife: "12–18 months",
      port: CHENNAI + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "broken-rice",
    name: "Broken Rice",
    category: "rice",
    descriptor: "100% broken, for food and feed",
    description:
      "Sortex-cleaned broken grains for food processing, brewing and feed. Subject to prevailing Indian export rules for broken rice.",
    images: [images.brokenRice],
    specsConfirmed: false,
    specs: {
      varieties: "100% broken white / parboiled",
      origin: "Tamil Nadu, Andhra Pradesh",
      season: "Year-round (subject to export policy)",
      packaging: "50 kg PP bags",
      moq: "1 × 20 ft container",
      shelfLife: "12 months",
      port: CHENNAI + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "rice-flour",
    name: "Rice Flour",
    category: "rice",
    descriptor: "Fine-milled white rice flour",
    description:
      "Fine, dry-milled rice flour for bakeries, snack makers and gluten-free food production.",
    images: [images.riceFlour],
    specsConfirmed: false,
    specs: {
      varieties: "Raw rice flour, roasted rice flour",
      origin: "Tamil Nadu",
      season: "Year-round",
      packaging: "500 g, 1 kg retail packs; 25 kg multi-wall paper bags",
      moq: "5 MT (mixed loads possible)",
      shelfLife: "9–12 months",
      port: CHENNAI + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "flattened-rice-poha",
    name: "Flattened Rice (Poha)",
    category: "rice",
    descriptor: "Thick, medium and thin flakes",
    description:
      "Rice flattened into light, dry flakes. Ready to soak and cook, a staple for South Asian retail and food service.",
    images: [images.poha],
    specsConfirmed: false,
    specs: {
      varieties: "Thick, medium, thin; white and red rice poha",
      origin: "Tamil Nadu, Chhattisgarh, Madhya Pradesh",
      season: "Year-round",
      packaging: "500 g, 1 kg retail packs; 20, 30 kg bags",
      moq: "5 MT",
      shelfLife: "6–9 months",
      port: CHENNAI + TBC,
      shipping: ["Sea (dry container)"],
    },
  },

  // ---------------- SPICES ----------------
  {
    slug: "green-cardamom",
    name: "Green Cardamom",
    category: "spices",
    descriptor: "Bold, bright green pods",
    description:
      "Hand-picked green cardamom from the Idukki highlands, graded by pod size and colour for strong aroma.",
    images: [images.cardamom, images.cardamom2],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "8 mm+ bold, 7–8 mm, 6–7 mm; AGEB / AGB grades",
      origin: "Idukki (Kerala), Bodinayakanur (Tamil Nadu)",
      season: "Harvest Aug – Feb; supplied year-round",
      packaging: "1, 5, 10 kg vacuum or poly-lined cartons",
      moq: "500 kg",
      shelfLife: "12 months in cool, dry storage",
      port: "Cochin, Chennai" + TBC,
      shipping: ["Sea (dry container)", "Air freight"],
    },
  },
  {
    slug: "black-pepper",
    name: "Black Pepper",
    category: "spices",
    descriptor: "Malabar, whole and cleaned",
    description:
      "Sun-dried Malabar black pepper, machine cleaned and graded by bulk density and size.",
    images: [images.pepper],
    specsConfirmed: false,
    specs: {
      varieties: "Malabar garbled (MG1), 500 / 550 / 570 g/L bulk density",
      origin: "Kerala, Karnataka (Coorg)",
      season: "Harvest Dec – Mar; supplied year-round",
      packaging: "25, 50 kg jute or PP bags; 1 kg retail packs",
      moq: "1 MT",
      shelfLife: "24 months",
      port: "Cochin, Chennai" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },

  // ---------------- FRUITS ----------------
  {
    slug: "pomegranate",
    name: "Pomegranate",
    category: "fruits",
    descriptor: "Bhagwa, deep red arils",
    description:
      "Bhagwa pomegranates with deep red skin and sweet, soft-seeded arils. Graded by weight and packed in ventilated cartons for reefer shipping.",
    images: [images.pomegranate, images.pomegranate2, images.pomegranate3],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "Bhagwa (Kesar), Arakta; 200–450 g count sizes",
      origin: "Solapur & Nashik (Maharashtra), Karnataka",
      season: "Peak Sep – Mar; limited supply year-round",
      packaging: "3.5, 4, 5 kg corrugated cartons with trays",
      moq: "1 × 40 ft reefer (approx. 4,800 cartons)",
      shelfLife: "45–60 days at 5–7°C",
      port: "Nhava Sheva (JNPT), Chennai" + TBC,
      shipping: ["Sea (reefer)", "Air freight"],
    },
  },
  {
    slug: "banana",
    name: "Banana",
    category: "fruits",
    descriptor: "Cavendish (G9), green-shipped",
    description:
      "Grand Naine Cavendish bananas, harvested green, de-handed and packed in ventilated cartons for controlled ripening at destination.",
    images: [images.banana, images.banana2],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "Grand Naine (G9) Cavendish, Robusta, Nendran",
      origin: "Theni & Trichy (Tamil Nadu), Jalgaon (Maharashtra), Andhra Pradesh",
      season: "Year-round",
      packaging: "13 kg cartons, vacuum-packed polybag liner",
      moq: "1 × 40 ft reefer (approx. 1,540 cartons)",
      shelfLife: "21–28 days at 13–14°C",
      port: CHENNAI + ", Tuticorin" + TBC,
      shipping: ["Sea (reefer)"],
    },
  },
  {
    slug: "grapes",
    name: "Grapes",
    category: "fruits",
    descriptor: "Black and green seedless",
    description:
      "Seedless table grapes from Nashik vineyards, cooled within hours of harvest and packed in punnets or bulk cartons.",
    images: [images.grapes, images.grapes2],
    specsConfirmed: false,
    specs: {
      varieties: "Thompson Seedless, Sonaka, Sharad (black), Flame",
      origin: "Nashik & Sangli (Maharashtra)",
      season: "Jan – Apr",
      packaging: "4.5, 5, 8 kg cartons; 500 g punnets",
      moq: "1 × 40 ft reefer",
      shelfLife: "30–45 days at 0–1°C",
      port: "Nhava Sheva (JNPT)" + TBC,
      shipping: ["Sea (reefer)", "Air freight"],
    },
  },
  {
    slug: "watermelon",
    name: "Watermelon",
    category: "fruits",
    descriptor: "Sugar Baby and Kiran",
    description:
      "Sweet, firm watermelons in uniform weight bands, for regional sea and road shipments.",
    images: [images.watermelon],
    specsConfirmed: false,
    specs: {
      varieties: "Sugar Baby, Kiran, Namdhari; 2–8 kg",
      origin: "Tamil Nadu, Karnataka, Andhra Pradesh",
      season: "Dec – May",
      packaging: "Bulk bins or cartons of 2–4 fruits",
      moq: "1 × 40 ft reefer",
      shelfLife: "14–21 days at 10–15°C",
      port: CHENNAI + TBC,
      shipping: ["Sea (reefer)"],
    },
  },
  {
    slug: "papaya",
    name: "Papaya",
    category: "fruits",
    descriptor: "Red Lady, colour-break harvest",
    description:
      "Red Lady papayas harvested at colour break, foam-netted and cartoned to protect skin during transit.",
    images: [images.papaya],
    specsConfirmed: false,
    specs: {
      varieties: "Red Lady (786), Taiwan; 0.8–1.8 kg",
      origin: "Tamil Nadu, Andhra Pradesh, Karnataka",
      season: "Year-round",
      packaging: "5, 10 kg cartons with foam nets",
      moq: "Air: 500 kg; Sea: 1 × 40 ft reefer",
      shelfLife: "14–21 days at 10–12°C",
      port: CHENNAI + TBC,
      shipping: ["Sea (reefer)", "Air freight"],
    },
  },

  // ---------------- VEGETABLES ----------------
  {
    slug: "onion",
    name: "Onion",
    category: "vegetables",
    descriptor: "Nashik red, pink and white",
    description:
      "Dry-skinned Nashik red onions, cured and sorted by diameter. Also small Bangalore rose onions and white onions on request.",
    images: [images.onion, images.onion2],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "Nashik Red, Bangalore Rose, Krishnapuram, White; 25–35 / 35–45 / 45–55 / 55+ mm",
      origin: "Nashik (Maharashtra), Karnataka, Tamil Nadu",
      season: "Year-round (Kharif & Rabi crops)",
      packaging: "5, 10, 20, 25 kg mesh or jute bags",
      moq: "1 × 40 ft container (approx. 29 MT)",
      shelfLife: "30–90 days depending on crop and storage",
      port: "Nhava Sheva (JNPT), Chennai" + TBC,
      shipping: ["Sea (dry container)", "Sea (reefer)"],
    },
  },
  {
    slug: "garlic",
    name: "Garlic",
    category: "vegetables",
    descriptor: "Single and multi-clove",
    description:
      "Indian white and purple garlic, dried, cleaned and graded by bulb size.",
    images: [images.garlic],
    specsConfirmed: false,
    specs: {
      varieties: "Ooty (single), Desi multi-clove; 30–60 mm bulbs",
      origin: "Madhya Pradesh, Rajasthan, Nilgiris (Tamil Nadu)",
      season: "Mar – Sep (peak); stored stock year-round",
      packaging: "10, 20 kg mesh bags; 5 kg cartons",
      moq: "1 × 20 ft container",
      shelfLife: "3–6 months",
      port: "Nhava Sheva (JNPT), Chennai" + TBC,
      shipping: ["Sea (dry container)", "Sea (reefer)"],
    },
  },
  {
    slug: "tomato",
    name: "Tomato",
    category: "vegetables",
    descriptor: "Firm, round, turning stage",
    description:
      "Firm round tomatoes harvested at turning stage for regional markets reachable by short reefer transit.",
    images: [images.tomato],
    specsConfirmed: false,
    specs: {
      varieties: "Hybrid round (Saaho, Abhinav); 60–80 g",
      origin: "Krishnagiri (Tamil Nadu), Kolar (Karnataka), Andhra Pradesh",
      season: "Year-round",
      packaging: "10, 15 kg ventilated cartons or crates",
      moq: "1 × 40 ft reefer",
      shelfLife: "10–14 days at 10–12°C",
      port: CHENNAI + TBC,
      shipping: ["Sea (reefer)"],
    },
  },
  {
    slug: "capsicum",
    name: "Capsicum",
    category: "vegetables",
    descriptor: "Green, red and yellow",
    description:
      "Polyhouse-grown bell peppers in green, red and yellow, sorted by size and colour uniformity.",
    images: [images.capsicum],
    specsConfirmed: false,
    specs: {
      varieties: "Green (Indra), coloured (red/yellow); 150–250 g",
      origin: "Hosur (Tamil Nadu), Bengaluru Rural (Karnataka)",
      season: "Year-round",
      packaging: "5 kg cartons",
      moq: "Air: 500 kg; Sea: 1 × 40 ft reefer",
      shelfLife: "14–21 days at 7–10°C",
      port: CHENNAI + TBC,
      shipping: ["Sea (reefer)", "Air freight"],
    },
  },
  {
    slug: "green-chilli",
    name: "Green Chilli",
    category: "vegetables",
    descriptor: "G4 and Jwala, fresh",
    description:
      "Fresh green chillies with stems intact, sorted and packed for air freight to Gulf and European markets.",
    images: [images.chilli],
    specsConfirmed: false,
    specs: {
      varieties: "G4, Jwala, Bullet; 6–10 cm",
      origin: "Guntur (Andhra Pradesh), Tamil Nadu, Karnataka",
      season: "Year-round",
      packaging: "4, 5 kg ventilated cartons",
      moq: "Air: 300 kg",
      shelfLife: "10–14 days at 7–10°C",
      port: "Chennai Airport (MAA)" + TBC,
      shipping: ["Air freight", "Sea (reefer)"],
    },
  },
  {
    slug: "cucumber",
    name: "Cucumber",
    category: "vegetables",
    descriptor: "Green, fresh and gherkin",
    description:
      "Fresh slicing cucumbers and small gherkins, graded by length and packed to protect against moisture loss.",
    images: [images.cucumber],
    specsConfirmed: false,
    specs: {
      varieties: "Slicing cucumber, gherkin (fresh)",
      origin: "Karnataka, Tamil Nadu",
      season: "Year-round",
      packaging: "5, 10 kg cartons",
      moq: "Air: 500 kg; Sea: 1 × 40 ft reefer",
      shelfLife: "10–14 days at 10–12°C",
      port: CHENNAI + TBC,
      shipping: ["Sea (reefer)", "Air freight"],
    },
  },

  // ---------------- AGRO PRODUCTS ----------------
  {
    slug: "coconut",
    name: "Coconut",
    category: "agro",
    descriptor: "Semi-husked, mature",
    description:
      "Mature semi-husked coconuts from Pollachi with thick white meat, graded by weight and packed in mesh bags.",
    images: [images.coconut],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "Semi-husked mature coconut; 450–650 g",
      origin: "Pollachi (Tamil Nadu), Kerala",
      season: "Year-round",
      packaging: "Mesh bags of 25 nuts; jumbo bags",
      moq: "1 × 40 ft container (approx. 26,000 nuts)",
      shelfLife: "45–60 days",
      port: "Tuticorin, Cochin" + TBC,
      shipping: ["Sea (dry container)", "Sea (reefer)"],
    },
  },
  {
    slug: "banana-leaves",
    name: "Banana Leaves",
    category: "agro",
    descriptor: "Fresh, cut and cleaned",
    description:
      "Fresh banana leaves cleaned, trimmed to size and packed in cartons for restaurants and ethnic grocery stores abroad.",
    images: [images.bananaLeaf],
    specsConfirmed: false,
    specs: {
      varieties: "Full leaf, cut sizes on request",
      origin: "Tamil Nadu, Kerala",
      season: "Year-round",
      packaging: "5, 10 kg cartons",
      moq: "Air: 200 kg",
      shelfLife: "7–14 days chilled",
      port: "Chennai Airport (MAA)" + TBC,
      shipping: ["Air freight", "Sea (reefer)"],
    },
  },
  {
    slug: "peanut",
    name: "Peanut (Groundnut)",
    category: "agro",
    descriptor: "Bold and Java kernels",
    description:
      "Groundnut kernels in bold and Java types, machine sorted for size, low aflatoxin and clean appearance.",
    images: [images.peanut, images.peanut2],
    specsConfirmed: false,
    specs: {
      varieties: "Bold (38/42, 40/50), Java (50/60, 60/70, 80/90), in-shell",
      origin: "Gujarat, Rajasthan, Tamil Nadu",
      season: "New crop Oct – Dec; supplied year-round",
      packaging: "25, 50 kg vacuum or PP bags",
      moq: "1 × 20 ft container",
      shelfLife: "9–12 months",
      port: "Mundra, Chennai" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "wheat",
    name: "Wheat",
    category: "agro",
    descriptor: "Milling wheat, Lokwan & Sharbati",
    description:
      "Clean, sortexed Indian wheat for flour mills and food processors. Hard and semi-hard varieties with good gluten and low moisture. Exports subject to prevailing Indian export policy.",
    images: [images.wheat, images.wheatField],
    specsConfirmed: false,
    specs: {
      varieties: "Lokwan, Sharbati (MP), Durum; 12–13.5% protein",
      origin: "Madhya Pradesh, Punjab, Gujarat",
      season: "New crop Apr – Jun (subject to export policy)",
      packaging: "50 kg PP bags; bulk in container liners",
      moq: "1 × 20 ft container (approx. 25 MT)",
      shelfLife: "12 months in dry storage",
      port: "Mundra, Kandla" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "yellow-maize",
    name: "Yellow Maize (Corn)",
    category: "agro",
    descriptor: "Feed and food grade",
    description:
      "Dried yellow maize for poultry feed, starch and food processing, cleaned and checked for moisture and aflatoxin.",
    images: [images.maize, images.maize2],
    specsConfirmed: false,
    specs: {
      varieties: "Yellow maize, feed & food grade; moisture max 14%",
      origin: "Karnataka, Andhra Pradesh, Bihar, Tamil Nadu",
      season: "Kharif crop Oct – Dec; Rabi crop Mar – May",
      packaging: "50 kg PP bags; bulk in container liners",
      moq: "1 × 20 ft container",
      shelfLife: "9–12 months",
      port: CHENNAI + ", Tuticorin" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "chickpeas",
    name: "Chickpeas (Chana)",
    category: "agro",
    descriptor: "Kabuli and Desi",
    description:
      "Machine-cleaned chickpeas graded by count. Kabuli for canning and retail, Desi for dal and besan production.",
    images: [images.chickpeas, images.chickpeas2],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "Kabuli 40/42, 42/44, 44/46, 58/60 count; Desi chana",
      origin: "Madhya Pradesh, Maharashtra, Rajasthan",
      season: "New crop Mar – May; supplied year-round",
      packaging: "25, 50 kg PP or jute bags; 1 kg retail packs",
      moq: "1 × 20 ft container",
      shelfLife: "12 months",
      port: "Nhava Sheva (JNPT), Mundra" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "toor-dal",
    name: "Toor Dal (Pigeon Pea)",
    category: "agro",
    descriptor: "Split, polished and unpolished",
    description:
      "Split pigeon peas, the everyday dal of South Asian kitchens. Sorted for uniform size and colour, polished or unpolished.",
    images: [images.toorDal],
    specsConfirmed: false,
    specs: {
      varieties: "Toor dal (polished / unpolished / oily); whole tur",
      origin: "Maharashtra, Karnataka, Gujarat",
      season: "Year-round",
      packaging: "1, 5 kg retail packs; 25, 30, 50 kg bags",
      moq: "5 MT (mixed loads possible)",
      shelfLife: "12 months",
      port: "Nhava Sheva (JNPT), Chennai" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "green-gram",
    name: "Green Gram (Moong)",
    category: "agro",
    descriptor: "Whole, split and dal",
    description:
      "Whole green moong for sprouting and cooking, plus split and yellow moong dal. Cleaned and sortexed.",
    images: [images.greenGram, images.greenGram2],
    specsConfirmed: false,
    specs: {
      varieties: "Whole moong (bold / medium), split moong, yellow moong dal",
      origin: "Rajasthan, Maharashtra, Karnataka, Tamil Nadu",
      season: "Kharif crop Sep – Nov; supplied year-round",
      packaging: "1 kg retail packs; 25, 50 kg bags",
      moq: "5 MT",
      shelfLife: "12 months",
      port: CHENNAI + ", Nhava Sheva (JNPT)" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "millets",
    name: "Millets",
    category: "agro",
    descriptor: "Ragi, bajra, jowar and more",
    description:
      "Indian millets for health-food brands and ethnic retail: finger millet (ragi), pearl millet (bajra), sorghum (jowar) and small millets, whole or as flour.",
    images: [images.millets, images.milletField],
    featured: true,
    specsConfirmed: false,
    specs: {
      varieties: "Ragi, bajra, jowar, foxtail, little & kodo millet; whole grain or flour",
      origin: "Karnataka, Tamil Nadu, Rajasthan, Maharashtra",
      season: "Year-round",
      packaging: "500 g, 1 kg retail packs; 25, 50 kg bags",
      moq: "5 MT (mixed millets possible)",
      shelfLife: "9–12 months (flour 4–6 months)",
      port: CHENNAI + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "jaggery",
    name: "Jaggery",
    category: "agro",
    descriptor: "Blocks, cubes and powder",
    description:
      "Unrefined cane sugar made the traditional way, with no chemicals added. Available as blocks, small cubes and free-flowing powder.",
    images: [images.jaggery],
    specsConfirmed: false,
    specs: {
      varieties: "Golden / dark jaggery; 1 kg blocks, 10–30 g cubes, powder",
      origin: "Tamil Nadu, Maharashtra (Kolhapur), Uttar Pradesh",
      season: "Production Nov – Apr; supplied year-round",
      packaging: "500 g, 1 kg retail packs; 25 kg cartons",
      moq: "5 MT",
      shelfLife: "9–12 months in cool, dry storage",
      port: CHENNAI + ", Nhava Sheva (JNPT)" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
  {
    slug: "sesame-seeds",
    name: "Sesame Seeds",
    category: "agro",
    descriptor: "Natural and hulled, white and black",
    description:
      "Cleaned sesame seeds for bakeries, tahini and oil mills. Natural and hulled, sortexed to high purity.",
    images: [images.sesame],
    specsConfirmed: false,
    specs: {
      varieties: "Natural white 99.95%, hulled white 99.98%, black sesame",
      origin: "Gujarat, Rajasthan, Tamil Nadu",
      season: "Kharif crop Sep – Nov; summer crop May – Jun",
      packaging: "25, 50 kg PP or paper bags",
      moq: "1 × 20 ft container",
      shelfLife: "12 months",
      port: "Mundra, Chennai" + TBC,
      shipping: ["Sea (dry container)"],
    },
  },
];

export const specLabels: Record<keyof ProductSpecs, string> = {
  varieties: "Varieties / Grades",
  origin: "Origin (India)",
  season: "Season / Availability",
  packaging: "Packaging options",
  moq: "Minimum order (MOQ)",
  shelfLife: "Shelf life",
  port: "Port of loading",
  shipping: "Shipping mode",
};

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
export const featuredProducts = () => products.filter((p) => p.featured);
export const relatedProducts = (p: Product, n = 4) =>
  products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, n);
