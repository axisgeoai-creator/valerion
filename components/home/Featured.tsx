import { products } from "../../data/products";
import ProductCard from "../ui/ProductCard";

export default function Featured() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-yellow-500 uppercase tracking-[6px] text-center">
          Featured Collection
        </p>

        <h2 className="text-5xl font-bold text-center mt-4">
          Our Luxury Perfumes
        </h2>

        <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
          Discover handcrafted premium fragrances inspired by elegance,
          confidence and timeless luxury.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>
    </section>
  );
}