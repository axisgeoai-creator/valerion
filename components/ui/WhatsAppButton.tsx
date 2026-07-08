"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918084605612?text=Hello%20VAL%C3%89RION%20Team,%20I%20am%20interested%20in%20your%20luxury%20perfumes."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl shadow-2xl transition duration-300 hover:scale-110 hover:bg-green-600"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  );
}