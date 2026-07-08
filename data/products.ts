import { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    slug: "whisky-wood",
    name: "Whisky Wood",
    category: "Luxury Collection",
    description:
      "A premium woody fragrance inspired by whisky barrels with warm amber and vanilla notes.",
    price: 999,
    image: "/images/whisky-wood.jpg",
    stock: 20,
    rating: 4.9,
    featured: true,
  },

  {
    id: 2,
    slug: "royal-oud",
    name: "Royal Oud",
    category: "Premium Collection",
    description:
      "A royal oud fragrance crafted for elegance and confidence.",
    price: 1499,
    image: "/images/whisky-wood.jpg",
    stock: 15,
    rating: 4.8,
    featured: true,
  },

  {
    id: 3,
    slug: "black-gold",
    name: "Black Gold",
    category: "Signature Edition",
    description:
      "Bold black gold fragrance with rich amber and smoky notes.",
    price: 1999,
    image: "/images/whisky-wood.jpg",
    stock: 10,
    rating: 5,
    featured: true,
  },

  {
    id: 4,
    slug: "royal-musk",
    name: "Royal Musk",
    category: "Limited Edition",
    description:
      "Luxury musk fragrance with long-lasting freshness.",
    price: 2499,
    image: "/images/whisky-wood.jpg",
    stock: 8,
    rating: 4.7,
    featured: true,
  },
];