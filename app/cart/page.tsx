"use client";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { useCart } from "../../context/CartContext";
import Image from "next/image";

export default function CartPage() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <>
      <Header />

      <main className="bg-black text-white min-h-screen pt-32 pb-20">

        <div className="max-w-7xl mx-auto px-8">

          <h1 className="text-5xl font-bold mb-12">
            Shopping Cart
          </h1>

          {cart.length === 0 ? (

            <div className="bg-zinc-900 rounded-3xl p-16 text-center">

              <h2 className="text-3xl font-bold">
                Your Cart is Empty
              </h2>

              <p className="text-gray-400 mt-4">
                Start shopping to add premium perfumes.
              </p>

            </div>

          ) : (

            <div className="grid lg:grid-cols-3 gap-10">

              {/* Cart Items */}

              <div className="lg:col-span-2 space-y-6">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="bg-zinc-900 rounded-3xl p-6 flex gap-6 items-center"
                  >

                    <Image
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={160}
                      className="rounded-2xl"
                    />

                    <div className="flex-1">

                      <h2 className="text-2xl font-bold">
                        {item.name}
                      </h2>

                      <p className="text-yellow-500 text-xl mt-2">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-4 mt-6">

                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="w-10 h-10 rounded-full bg-zinc-800"
                        >
                          -
                        </button>

                        <span className="text-xl">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQty(item.id)}
                          className="w-10 h-10 rounded-full bg-zinc-800"
                        >
                          +
                        </button>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-6 text-red-500"
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

              {/* Summary */}

              <div className="bg-zinc-900 rounded-3xl p-8 h-fit sticky top-32">

                <h2 className="text-3xl font-bold">
                  Order Summary
                </h2>

                <div className="flex justify-between mt-8">

                  <span>Subtotal</span>

                  <span>₹{totalPrice}</span>

                </div>

                <div className="flex justify-between mt-4">

                  <span>Shipping</span>

                  <span className="text-green-500">
                    FREE
                  </span>

                </div>

                <div className="border-t border-zinc-700 mt-8 pt-8 flex justify-between text-2xl font-bold">

                  <span>Total</span>

                  <span className="text-yellow-500">
                    ₹{totalPrice}
                  </span>

                </div>

                <button className="w-full bg-yellow-500 text-black py-4 rounded-full mt-10 font-bold hover:bg-yellow-400 transition">

                  Proceed To Checkout

                </button>

              </div>

            </div>

          )}

        </div>

      </main>

      <Footer />
    </>
  );
}