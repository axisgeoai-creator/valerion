"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "../../context/WishlistContext";

type Product = {
  product: {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
  };
};

export default function ProductCard({ product }: Product) {
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const favourite = isInWishlist(product.id);

  return (
    <div className="group bg-[#111] rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-500 transition duration-500 hover:-translate-y-2">

      {/* Wishlist */}

      <div className="absolute mt-4 ml-4 z-20">

        <button
          onClick={() =>
            favourite
              ? removeFromWishlist(product.id)
              : addToWishlist({
                  id: product.id,
                  name: product.name,
                  image: product.image,
                  price: product.price,
                })
          }
          className="text-3xl"
        >
          {favourite ? "❤️" : "🤍"}
        </button>

      </div>

      {/* Image */}

      <div className="relative h-80 flex items-center justify-center bg-gradient-to-b from-[#1b1b1b] to-black overflow-hidden">

        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-6 group-hover:scale-110 transition duration-500"
        />

      </div>

      {/* Content */}

      <div className="p-6">

        <p className="uppercase tracking-[4px] text-yellow-500 text-sm">
          {product.category}
        </p>

        <h2 className="text-3xl font-bold mt-3">
          {product.name}
        </h2>

        <div className="mt-3 text-yellow-500">
          ⭐⭐⭐⭐⭐
        </div>

        <div className="flex justify-between items-center mt-8">

          <h3 className="text-3xl font-bold text-yellow-500">
            ₹{product.price}
          </h3>

          <Link href={`/product/${product.id}`}>
            <button className="bg-yellow-500 text-black px-5 py-3 rounded-full font-semibold hover:bg-yellow-400 transition">
              View
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}