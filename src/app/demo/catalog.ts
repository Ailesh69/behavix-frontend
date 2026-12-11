// A made-up catalogue for the demo shop. Ids match the traffic simulator's.
// Photos are picsum.photos with per-slug seeds — deterministic and free,
// honest with the shop being a demo.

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
  photoId: number;
};

export const products: Product[] = [
  // Stationery
  { id: "dot-grid-notebook", name: "Dot-grid notebook", price: 18, category: "Stationery", photoId: 20 },
  { id: "felt-tip-pens", name: "Felt-tip pen set", price: 24, category: "Stationery", photoId: 24 },
  { id: "wax-seal-kit", name: "Wax seal kit", price: 32, category: "Stationery", photoId: 60 },
  { id: "field-journal", name: "A5 field journal", price: 26, category: "Stationery", photoId: 42 },
  { id: "washi-tape", name: "Washi tape bundle", price: 14, category: "Stationery", photoId: 65 },
  { id: "brass-letter-opener", name: "Brass letter opener", price: 38, category: "Stationery", photoId: 180 },

  // Fashion
  { id: "linen-shirt", name: "Linen shirt", price: 68, category: "Fashion", photoId: 256 },
  { id: "canvas-tote", name: "Canvas tote", price: 34, category: "Fashion", photoId: 325 },
  { id: "wool-beanie", name: "Wool beanie", price: 29, category: "Fashion", photoId: 338 },
  { id: "oxford-loafer", name: "Oxford loafer", price: 165, category: "Fashion", photoId: 366 },
  { id: "merino-scarf", name: "Merino scarf", price: 48, category: "Fashion", photoId: 433 },
  { id: "denim-jacket", name: "Denim jacket", price: 128, category: "Fashion", photoId: 453 },

  // Daily needs
  { id: "cedar-soap", name: "Cedar soap bar", price: 9, category: "Daily needs", photoId: 488 },
  { id: "beeswax-candle", name: "Beeswax candle", price: 22, category: "Daily needs", photoId: 494 },
  { id: "linen-tea-towel", name: "Linen tea towel", price: 16, category: "Daily needs", photoId: 501 },
  { id: "ceramic-mug", name: "Ceramic mug", price: 22, category: "Daily needs", photoId: 513 },
  { id: "french-press", name: "French press", price: 42, category: "Daily needs", photoId: 541 },
  { id: "cast-iron-pan", name: "Cast-iron pan", price: 78, category: "Daily needs", photoId: 582 },

  // Supplements
  { id: "daily-multivitamin", name: "Daily multivitamin", price: 28, category: "Supplements", photoId: 628 },
  { id: "omega-3", name: "Omega-3 capsules", price: 24, category: "Supplements", photoId: 661 },
  { id: "magnesium-powder", name: "Magnesium powder", price: 32, category: "Supplements", photoId: 684 },
  { id: "collagen-peptides", name: "Collagen peptides", price: 38, category: "Supplements", photoId: 718 },
  { id: "electrolyte-sachets", name: "Electrolyte sachets", price: 18, category: "Supplements", photoId: 737 },
  { id: "vitamin-d-drops", name: "Vitamin D drops", price: 15, category: "Supplements", photoId: 823 },
];

export function photoFor(p: Product): string {
  return `https://picsum.photos/id/${p.photoId}/600/600`;
}
