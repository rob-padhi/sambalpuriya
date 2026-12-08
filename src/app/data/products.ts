export type Product = {
  id: number;
  name: string;
  category: "saree" | "dress";
  subCategory: string;
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  description: string;
  details: string[];
  fabric: string;
  weave: string;
  blouseIncluded: boolean;
  length: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  tag?: "bestseller" | "new" | "limited";
  colors: string[];
};

import img1 from "../../imports/Screenshot_2026-06-12_at_12.33.24_AM.png";
import img2 from "../../imports/Screenshot_2026-06-12_at_12.33.32_AM.png";
import img3 from "../../imports/Screenshot_2026-06-12_at_12.34.28_AM.png";
import img4 from "../../imports/Screenshot_2026-06-12_at_12.34.33_AM.png";
import img5 from "../../imports/Screenshot_2026-06-12_at_12.35.02_AM.png";
import img6 from "../../imports/Screenshot_2026-06-12_at_12.35.14_AM.png";
import img7 from "../../imports/Screenshot_2026-06-12_at_12.35.20_AM.png";
import img8 from "../../imports/Screenshot_2026-06-12_at_12.36.03_AM.png";
import img9 from "../../imports/Screenshot_2026-06-12_at_12.36.17_AM.png";
import img10 from "../../imports/Screenshot_2026-06-12_at_12.37.03_AM.png";

export { img1, img2, img3, img4, img5, img6, img7, img8, img9, img10 };

export const products: Product[] = [
  {
    id: 1,
    name: "Red Black Bichitrapuri Sambalpuri Cotton Saree",
    category: "saree",
    subCategory: "Bichitrapuri Saree",
    price: 3499,
    originalPrice: 4999,
    image: img1,
    images: [img1],
    description:
      "A striking Bichitrapuri Sambalpuri cotton saree in bold red and black, showcasing the intricate 'Bichitra' (meaning varied/mixed) ikat weave technique. This traditional style combines multiple motifs across the body and pallu, hand-woven by certified artisans from the Sambalpur district of Odisha using precise tie-and-dye resist-dyeing of individual threads.",
    details: [
      "Authentic Bichitrapuri double ikat weave",
      "Vibrant red & black color combination",
      "Mixed motif pattern across body and pallu",
      "GI certified Sambalpuri handloom",
      "Includes matching blouse piece",
    ],
    fabric: "Pure Cotton",
    weave: "Bichitrapuri Double Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.9,
    reviews: 218,
    tag: "bestseller",
    colors: ["Red", "Black", "Off-White"],
  },
  {
    id: 2,
    name: "Black Mahula Benta Sambalpuri Silk Saree",
    category: "saree",
    subCategory: "Silk Saree",
    price: 6499,
    originalPrice: 8800,
    image: img2,
    images: [img2],
    description:
      "A premium Sambalpuri silk saree featuring the revered Mahula Benta (Mahua flower motif) pattern on a deep black base with a rich red border. The Mahula flower holds deep cultural significance in Odia folklore and is considered auspicious. Woven from fine silk threads, this piece exemplifies the highest tier of Sambalpuri craftsmanship.",
    details: [
      "Luxurious Sambalpuri pure silk",
      "Sacred Mahula (Mahua flower) benta motif",
      "Deep black body with red silk border",
      "Premium single-thread silk ikat weave",
      "Certificate of authenticity included",
    ],
    fabric: "Pure Silk",
    weave: "Silk Ikat (Benta)",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.9,
    reviews: 156,
    tag: "limited",
    colors: ["Black", "Red", "Cream"],
  },
  {
    id: 3,
    name: "Off White Maroon Sea Green Kothi Animal Sambalpuri Cotton",
    category: "saree",
    subCategory: "Kothi Animal Saree",
    price: 3899,
    originalPrice: 5200,
    image: img3,
    images: [img3],
    description:
      "A unique and rare Sambalpuri cotton saree featuring the traditional Kothi (elephant and animal motif) design in a beautiful off-white, maroon, and sea-green color palette. Animal motifs like elephants (hati) and deer represent prosperity and are amongst the oldest traditional Sambalpuri weaving patterns passed down through generations.",
    details: [
      "Rare Kothi (animal motif) ikat pattern",
      "Off-white, maroon, sea-green palette",
      "Elephant & animal figures woven into fabric",
      "One of the oldest Sambalpuri motif traditions",
      "GI certified, woven in Sonepur, Odisha",
    ],
    fabric: "Pure Cotton",
    weave: "Kothi Animal Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.7,
    reviews: 89,
    colors: ["Off White", "Maroon", "Sea Green"],
  },
  {
    id: 4,
    name: "Blue Pink Sri Mandir Sambalpuri Cotton Saree",
    category: "saree",
    subCategory: "Sri Mandir Saree",
    price: 4599,
    originalPrice: 6500,
    image: img4,
    images: [img4],
    description:
      "An exquisitely crafted Sri Mandir (temple) motif Sambalpuri cotton saree in blue and pink tones. The Sri Mandir pattern draws inspiration from the iconic Jagannath Temple architecture of Puri, Odisha. The intricate temple border with deity motifs makes this saree deeply spiritual and a treasured piece for religious and festive occasions.",
    details: [
      "Sacred Sri Mandir (temple) motif design",
      "Inspired by Jagannath Temple architecture",
      "Blue and pink handloom cotton",
      "Deity-inspired border weave",
      "Perfect for pujas, festivals, religious wear",
    ],
    fabric: "Pure Cotton with Zari",
    weave: "Sri Mandir Temple Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.9,
    reviews: 203,
    tag: "bestseller",
    colors: ["Blue", "Pink", "Gold"],
  },
  {
    id: 5,
    name: "Black Orange Telia Rumal Design Sambalpuri Copper Sulphate",
    category: "saree",
    subCategory: "Telia Rumal Saree",
    price: 5299,
    originalPrice: 7200,
    image: img5,
    images: [img5],
    description:
      "A rare and collector-worthy Sambalpuri saree using the ancient Telia Rumal (oil-treated cloth) dyeing technique in striking black and orange. The copper sulphate mordant dyeing process gives this saree its distinctive luminous sheen and unusual colour fastness. The Telia Rumal technique predates modern textile chemistry and is now practised by only a handful of master weavers.",
    details: [
      "Ancient Telia Rumal (oil-treated) technique",
      "Copper sulphate mordant natural dyeing",
      "Distinctive black & orange luminous palette",
      "Extremely rare heritage craft — few artisans remaining",
      "Museum-quality collector's piece",
    ],
    fabric: "Fine Cotton",
    weave: "Telia Rumal Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 5.0,
    reviews: 45,
    tag: "limited",
    colors: ["Black", "Orange", "Cream"],
  },
  {
    id: 6,
    name: "Black Flower Design Sambalpuri Cotton Saree",
    category: "saree",
    subCategory: "Floral Ikat Saree",
    price: 3199,
    originalPrice: 4400,
    image: img6,
    images: [img6],
    description:
      "A timeless Sambalpuri cotton saree featuring an all-over black base adorned with intricate hand-woven flower (phula) motifs. The floral ikat patterns are meticulously dyed and woven using the traditional bandha technique, creating delicate blossoms that seem to float across the deep black fabric.",
    details: [
      "All-over floral (phula) ikat motifs",
      "Deep black base with contrast flower patterns",
      "Traditional bandha tie-dye technique",
      "Lightweight breathable cotton",
      "GI certified authentic Sambalpuri",
    ],
    fabric: "Fine Cotton",
    weave: "Floral Bandha Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.8,
    reviews: 134,
    tag: "new",
    colors: ["Black", "Navy Blue", "Red", "Cream"],
  },
  {
    id: 7,
    name: "Black Red Pasapali Script Sambalpuri Cotton Saree",
    category: "saree",
    subCategory: "Script Saree",
    price: 4899,
    originalPrice: 6800,
    image: img7,
    images: [img7],
    description:
      "An extraordinary limited-edition Sambalpuri saree weaving Odia script and folk text directly into the fabric. Set against a deep black body with a vibrant red pallu, the woven script narrates traditional Odia proverbs and verses. This one-of-a-kind piece celebrates the Odia language as a living cultural art form.",
    details: [
      "Unique Odia script & text woven into fabric",
      "Classic black body with red pallu",
      "Folk proverbs and verses as motifs",
      "Limited edition heritage piece",
      "Comes with cultural story booklet",
    ],
    fabric: "Pure Cotton",
    weave: "Script Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.9,
    reviews: 67,
    tag: "limited",
    colors: ["Black", "Red", "White"],
  },
  {
    id: 8,
    name: "Black White Pasapali Sambalpuri Dress Material",
    category: "dress",
    subCategory: "Dress Material Set",
    price: 2899,
    originalPrice: 3800,
    image: img8,
    images: [img8],
    description:
      "Elegant Sambalpuri dress material in the iconic pasapali (chess-board) pattern in classic black and white with a vibrant red dupatta. This three-piece unstitched set is perfect for a kurta-salwar combination that proudly showcases Odisha's world-famous weaving heritage in everyday wear.",
    details: [
      "3-piece unstitched set: top, bottom, dupatta",
      "Iconic pasapali chess-board pattern",
      "Black & white body with red dupatta",
      "Custom tailoring possible",
      "Comfortable handloom cotton for daily wear",
    ],
    fabric: "Handloom Cotton",
    weave: "Pasapali",
    blouseIncluded: false,
    length: "2.5m top + 2.5m bottom + 2.5m dupatta",
    inStock: true,
    rating: 4.7,
    reviews: 92,
    tag: "new",
    colors: ["Black", "White", "Red"],
  },
  {
    id: 9,
    name: "Maroon Navy Pasapali Sambalpuri Cotton Saree",
    category: "saree",
    subCategory: "Pasapali Saree",
    price: 2999,
    originalPrice: 4200,
    image: img9,
    images: [img9],
    description:
      "Classic Sambalpuri pasapali saree in a rich maroon, navy, and grey multi-tone color scheme. The traditional chess-board inspired squares in alternating shades create a bold, geometric look that has made Sambalpuri textiles world-famous. A versatile piece that works equally well for formal and festive occasions.",
    details: [
      "Traditional pasapali (chess-board) weave",
      "Rich maroon, navy, grey multi-tone",
      "Classic bordered design",
      "Versatile for formal and festive wear",
      "GI certified authentic Sambalpuri",
    ],
    fabric: "Pure Cotton",
    weave: "Pasapali Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.6,
    reviews: 138,
    colors: ["Maroon", "Navy", "Grey"],
  },
  {
    id: 10,
    name: "Blue Gold Pasapali Sambalpuri Cotton-Silk Saree",
    category: "saree",
    subCategory: "Pasapali Saree",
    price: 3199,
    originalPrice: 4400,
    image: img10,
    images: [img10],
    description:
      "A stunning Sambalpuri cotton-silk blend saree in royal blue and golden-khaki pasapali pattern with elegant black borders. The warmth of the golden tones contrasts beautifully with the cool royal blue, creating a sophisticated and balanced palette suited for both formal occasions and festive celebrations.",
    details: [
      "Blue & golden-khaki pasapali pattern",
      "Black border with traditional motifs",
      "Premium cotton-silk blend for natural sheen",
      "Hand-woven by skilled artisan families",
      "Ideal for office wear and festivities",
    ],
    fabric: "Cotton-Silk Blend",
    weave: "Pasapali Ikat",
    blouseIncluded: true,
    length: "5.5 meters + 0.8m blouse",
    inStock: true,
    rating: 4.8,
    reviews: 112,
    colors: ["Blue", "Gold", "Black"],
  },
];

export const categories = [
  {
    id: "saree",
    name: "Sambalpuri Sarees",
    description: "Authentic hand-woven ikat sarees from Odisha",
    count: products.filter((p) => p.category === "saree").length,
    image: img4,
  },
  {
    id: "dress",
    name: "Sambalpuri Dress",
    description: "Traditional dress materials & salwar sets",
    count: products.filter((p) => p.category === "dress").length,
    image: img8,
  },
];

/** URL slug from product name, e.g. "Red-Black-Bichitrapuri-Sambalpuri-Cotton-Saree" */
export const getProductSlug = (product: Pick<Product, "name">) =>
  product.name.trim().replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const getProductPath = (product: Pick<Product, "name">) => `/product/${getProductSlug(product)}`;

/** Case-insensitive slug lookup; numeric IDs still resolve so old links keep working. */
export const findProductBySlug = (slug?: string) => {
  if (!slug) return undefined;
  const key = decodeURIComponent(slug).toLowerCase();
  return (
    products.find((p) => getProductSlug(p).toLowerCase() === key) ??
    (/^\d+$/.test(key) ? products.find((p) => p.id === Number(key)) : undefined)
  );
};
