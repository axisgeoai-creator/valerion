"use client";

import Image from "next/image";
import Link from "next/link";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function WishlistPage() {
  const {
    wishlist,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  return (
    <>
      <Header />

      <main className="bg-black text-white min-h-screen pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-8">

          <h1 className="text-5xl font-bold mb-12">
            My Wishlist
          </h1>

          {wishlist.length === 0 ? (

            <div className="bg-zinc-900 rounded-3xl p-16 text-center">

              <h2 className="text-3xl font-bold">
                Wishlist is Empty ❤️
              </h2>

              <p className="text-gray-400 mt-4">
                Save your favourite perfumes here.
              </p>

              <Link
                href="/shop"
                className="inline-block mt-8 bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold"
              >
                Continue Shopping
              </Link>

            </div>

          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {wishlist.map((item) => (

                <div
                  key={item.id}
                  className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800"
                >

                  <div className="relative h-72">

                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-5"
                    />

                  </div>

                  <div className="p-6">

                    <h2 className="text-2xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-yellow-500 text-xl mt-3">
                      ₹{item.price}
                    </p>

                    <button
                      onClick={() =>
                        addToCart({
                          id: item.id,
                          name: item.name,
                          image: item.image,
                          price: item.price,
                        })
                      }
                      className="w-full bg-yellow-500 text-black py-3 rounded-full mt-6 font-semibold"
                    >
                      Add To Cart
                    </button>

                    <button
                      onClick={() =>
                        removeFromWishlist(item.id)
                      }
                      className="w-full border border-red-500 text-red-500 py-3 rounded-full mt-4"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>
      </main>

      <Footer />
    </>
  );
}