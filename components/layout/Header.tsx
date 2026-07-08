"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-yellow-500/20 shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">

        {/* Logo */}

        <Link
          href="/"
          className="text-4xl font-bold tracking-[6px] text-yellow-500"
        >
          VALÉRION
        </Link>

        {/* Navigation */}

        <nav className="hidden lg:flex items-center gap-10">

          <Link href="/" className="text-white hover:text-yellow-500 transition">
            Home
          </Link>

          <Link href="/shop" className="text-white hover:text-yellow-500 transition">
            Shop
          </Link>

          <Link href="/" className="text-white hover:text-yellow-500 transition">
            Collection
          </Link>

          <Link href="/" className="text-white hover:text-yellow-500 transition">
            About
          </Link>

          <Link href="/" className="text-white hover:text-yellow-500 transition">
            Contact
          </Link>

        </nav>

        {/* Right Side */}

        <div className="flex items-center gap-6">

          <button className="text-2xl hover:scale-110 transition">
            🔍
          </button>

          <button className="text-2xl hover:scale-110 transition">
            ❤️
          </button>

          <Link
            href="/cart"
            className="relative text-2xl hover:scale-110 transition"
          >
            🛒

            <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
              {totalItems}
            </span>

          </Link>

          <button className="bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition">
            Login
          </button>

        </div>

      </div>
    </header>
  );
}