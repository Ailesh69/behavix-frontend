// A made-up catalogue for the demo shop. Ids match the traffic simulator's.
// Photos are specific Unsplash URLs chosen to match each product.

export const categories = [
  "Stationery",
  "Fashion",
  "Daily needs",
  "Supplements",
] as const;

export type Category = (typeof categories)[number];

export type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  photo: string;
};

const u = (id: string) =>
  `https://images.unsplash.com/${id}?w=600&q=80&auto=format&fit=crop`;

export const products: Product[] = [
  // Stationery
  { id: "dot-grid-notebook", name: "Dot-grid notebook", price: 18, category: "Stationery", photo: u("photo-1591195852468-03a01d1375d6") },
  { id: "felt-tip-pens", name: "Felt-tip pen set", price: 24, category: "Stationery", photo: u("photo-1567855354833-ac2c4f967b0c") },
  { id: "wax-seal-kit", name: "Wax seal kit", price: 32, category: "Stationery", photo: u("photo-1641477176034-1a3e10c343a8") },
  { id: "field-journal", name: "A5 field journal", price: 26, category: "Stationery", photo: u("photo-1654542645651-5196f4931cd6") },
  { id: "washi-tape", name: "Washi tape bundle", price: 14, category: "Stationery", photo: u("photo-1777401085896-ce44b3bdc49c") },
  { id: "brass-letter-opener", name: "Brass letter opener", price: 38, category: "Stationery", photo: u("photo-1568051205303-79473a0bd86a") },

  // Fashion
  { id: "linen-shirt", name: "Linen shirt", price: 68, category: "Fashion", photo: u("photo-1617117475026-2eb3e68b63cf") },
  { id: "canvas-tote", name: "Canvas tote", price: 34, category: "Fashion", photo: u("photo-1548863227-3af567fc3b27") },
  { id: "wool-beanie", name: "Wool beanie", price: 29, category: "Fashion", photo: u("photo-1630691650107-53dd500d2907") },
  { id: "oxford-loafer", name: "Oxford loafer", price: 165, category: "Fashion", photo: u("photo-1616406432452-07bc5938759d") },
  { id: "merino-scarf", name: "Merino scarf", price: 48, category: "Fashion", photo: u("photo-1789845137167-5a6fed517e65") },
  { id: "denim-jacket", name: "Denim jacket", price: 128, category: "Fashion", photo: u("photo-1611312449408-fcece27cdbb7") },

  // Daily needs
  { id: "cedar-soap", name: "Cedar soap bar", price: 9, category: "Daily needs", photo: u("photo-1607006344152-62699f97b42c") },
  { id: "beeswax-candle", name: "Beeswax candle", price: 22, category: "Daily needs", photo: u("photo-1575980104345-05e59f75736c") },
  { id: "linen-tea-towel", name: "Linen tea towel", price: 16, category: "Daily needs", photo: u("photo-1738520420640-5818ce094b4e") },
  { id: "ceramic-mug", name: "Ceramic mug", price: 22, category: "Daily needs", photo: u("photo-1590422749897-47036da0b0ff") },
  { id: "french-press", name: "French press", price: 42, category: "Daily needs", photo: u("photo-1708127368781-cd5f069a90a5") },
  { id: "cast-iron-pan", name: "Cast-iron pan", price: 78, category: "Daily needs", photo: u("photo-1760322327906-397d8c28de1b") },

  // Supplements
  { id: "daily-multivitamin", name: "Daily multivitamin", price: 28, category: "Supplements", photo: u("photo-1664956618021-73c47736845e") },
  { id: "omega-3", name: "Omega-3 capsules", price: 24, category: "Supplements", photo: u("photo-1687200267616-83a40f3e674c") },
  { id: "magnesium-powder", name: "Magnesium powder", price: 32, category: "Supplements", photo: u("photo-1593095948071-474c5cc2989d") },
  { id: "collagen-peptides", name: "Collagen peptides", price: 38, category: "Supplements", photo: u("photo-1693996045463-6ea86d10a2e7") },
  { id: "electrolyte-sachets", name: "Electrolyte sachets", price: 18, category: "Supplements", photo: u("photo-1685029482784-16568efdbe49") },
  { id: "vitamin-d-drops", name: "Vitamin D drops", price: 15, category: "Supplements", photo: u("photo-1781344116880-029945a42b75") },
];

export function photoFor(p: Product): string {
  return p.photo;
}
