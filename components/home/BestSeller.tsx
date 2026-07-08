import { products } from "../../data/products";
import ProductCard from "../ui/ProductCard";

export default function BestSeller() {
  return (
    <section className="bg-[#0a0a0a] text-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-yellow-500 uppercase tracking-[6px] text-center">
          Best Sellers
        </p>

        <h2 className="text-5xl font-bold text-center mt-4">
          Customer Favorites
        </h2>

        <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
          Explore the most loved fragrances from the VALÉRION collection.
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