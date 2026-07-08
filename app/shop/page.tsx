"use client";

import { useMemo, useState } from "react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import ProductCard from "../../components/ui/ProductCard";

import { products } from "../../data/products";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Luxury Collection",
    "Premium Collection",
    "Signature Edition",
    "Limited Edition",
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        category === "All" || product.category === category;

      return matchSearch && matchCategory;
    });
  }, [search, category]);

  return (
    <>
      <Header />

      <main className="bg-black text-white min-h-screen pt-32">

        {/* Hero Banner */}

        <section className="max-w-7xl mx-auto px-8">

          <div className="rounded-3xl border border-yellow-500/20 bg-gradient-to-r from-[#1a1204] to-black p-16">

            <p className="uppercase tracking-[8px] text-yellow-500">
              Luxury Collection
            </p>

            <h1 className="text-6xl font-bold mt-6">
              Explore Our
              <br />
              Premium Perfumes
            </h1>

            <p className="text-gray-400 mt-8 max-w-2xl text-lg">
              Discover handcrafted fragrances inspired by elegance,
              confidence and timeless luxury.
            </p>

          </div>

        </section>

        {/* Search */}

        <section className="max-w-7xl mx-auto px-8 mt-16">

          <input
            type="text"
            placeholder="Search Perfume..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-6 py-5 outline-none focus:border-yellow-500"
          />

        </section>

        {/* Categories */}

        <section className="max-w-7xl mx-auto px-8 mt-10">

          <div className="flex flex-wrap gap-4">

            {categories.map((item) => (

              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-6 py-3 rounded-full transition ${
                  category === item
                    ? "bg-yellow-500 text-black"
                    : "bg-zinc-900 text-white hover:bg-yellow-500 hover:text-black"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

        </section>

        {/* Products */}

        <section className="max-w-7xl mx-auto px-8 py-20">

          {filteredProducts.length === 0 ? (

            <div className="text-center py-24">

              <h2 className="text-4xl font-bold">
                No Products Found
              </h2>

              <p className="text-gray-500 mt-5">
                Try another search keyword.
              </p>

            </div>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {filteredProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))}

            </div>

          )}

        </section>

      </main>

      <Footer />

    </>
  );
}