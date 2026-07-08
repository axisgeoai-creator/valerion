import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-yellow-500/20 mt-24">

      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}

          <div>

            <h2 className="text-4xl font-bold tracking-[4px] text-yellow-500">
              VALÉRION
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Crafted To Define You.
              <br />
              Premium luxury fragrances inspired by elegance,
              confidence and timeless sophistication.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white text-2xl font-semibold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">

              <Link href="/" className="text-gray-400 hover:text-yellow-500 transition">
                Home
              </Link>

              <Link href="/shop" className="text-gray-400 hover:text-yellow-500 transition">
                Shop
              </Link>

              <Link href="/cart" className="text-gray-400 hover:text-yellow-500 transition">
                Cart
              </Link>

              <Link href="/wishlist" className="text-gray-400 hover:text-yellow-500 transition">
                Wishlist
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white text-2xl font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-4">

              <p className="text-gray-400">
                📍 Coming Soon in Ahmedabad
              </p>

              <p className="text-gray-400">
                📞 +91 80846 05612
              </p>

              <p className="text-gray-400">
                📧 info@valerion.com
              </p>

            </div>

          </div>

          {/* Follow Us */}

          <div>

            <h3 className="text-white text-2xl font-semibold mb-6">
              Follow Us
            </h3>

            <div className="space-y-4">

              <a
                href="https://wa.me/918084605612"
                target="_blank"
                className="block text-gray-400 hover:text-yellow-500 transition"
              >
                💬 WhatsApp
              </a>

              <a
                href="#"
                className="block text-gray-400 hover:text-yellow-500 transition"
              >
                📷 Instagram
              </a>

              <a
                href="#"
                className="block text-gray-400 hover:text-yellow-500 transition"
              >
                👍 Facebook
              </a>

              <a
                href="#"
                className="block text-gray-400 hover:text-yellow-500 transition"
              >
                💼 LinkedIn
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-zinc-800 mt-16 pt-8 text-center">

          <p className="text-gray-500">
            © 2026 VALÉRION. All Rights Reserved.
          </p>

          <p className="text-gray-600 mt-3">
            Designed & Developed with ❤️ by <span className="text-yellow-500 font-semibold">AxisGeoAI</span>
          </p>

        </div>

      </div>

    </footer>
  );
}