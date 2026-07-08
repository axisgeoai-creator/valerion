import type { Metadata } from "next";
import "./globals.css";

import { CartProvider } from "../context/CartContext";
import { WishlistProvider } from "../context/WishlistContext";

import WhatsAppButton from "../components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "VALÉRION | Luxury Perfumes",
  description: "Luxury Perfume Brand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

        <WishlistProvider>

          <CartProvider>

            {children}

            <WhatsAppButton />

          </CartProvider>

        </WishlistProvider>

      </body>
    </html>
  );
}