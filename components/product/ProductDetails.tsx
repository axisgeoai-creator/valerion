"use client";

import Image from "next/image";
import Button from "../ui/Button";
import { Product } from "../../types/product";
import { useCart } from "../../context/CartContext";

type Props = {
  product: Product;
};

export default function ProductDetails({ product }: Props) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    alert(`${product.name} added to cart`);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left */}

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-10 flex justify-center">

        <Image
          src={product.image}
          alt={product.name}
          width={450}
          height={650}
          priority
          className="rounded-3xl object-contain hover:scale-105 transition duration-500"
        />

      </div>

      {/* Right */}

      <div>

        <p className="uppercase tracking-[6px] text-yellow-500">
          {product.category}
        </p>

        <h1 className="text-6xl font-bold mt-5">
          {product.name}
        </h1>

        <div className="flex items-center gap-5 mt-5">

          <span className="text-yellow-500 text-xl">
            ⭐ {product.rating}
          </span>

          <span className="text-green-500">
            In Stock ({product.stock})
          </span>

        </div>

        <p className="text-gray-400 mt-8 leading-9 text-lg">
          {product.description}
        </p>

        <h2 className="text-yellow-500 text-5xl font-bold mt-10">
          ₹{product.price}
        </h2>

        <div className="flex gap-5 mt-10">

          <button
            onClick={handleAddToCart}
            className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 transition"
          >
            Add To Cart
          </button>

          <Button variant="outline">
            Buy Now
          </Button>

        </div>

        <div className="mt-16">

          <h3 className="text-3xl font-bold">
            Product Highlights
          </h3>

          <ul className="mt-6 space-y-4 text-gray-400">

            <li>✔ Premium Imported Ingredients</li>
            <li>✔ Long Lasting Fragrance</li>
            <li>✔ Luxury Glass Bottle</li>
            <li>✔ Elegant Gift Packaging</li>
            <li>✔ Free Shipping Across India</li>

          </ul>

        </div>

      </div>

    </div>
  );
}