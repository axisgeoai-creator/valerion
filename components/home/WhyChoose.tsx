export default function WhyChoose() {
  const features = [
    {
      icon: "💎",
      title: "Premium Ingredients",
      desc: "Crafted using the finest imported fragrance oils.",
    },
    {
      icon: "⏳",
      title: "24 Hours Long Lasting",
      desc: "A signature fragrance that stays with you all day.",
    },
    {
      icon: "🌍",
      title: "Imported Oils",
      desc: "Luxury perfume oils sourced from France & Dubai.",
    },
    {
      icon: "🎁",
      title: "Luxury Packaging",
      desc: "Elegant bottles and premium gift-ready boxes.",
    },
  ];

  return (
    <section className="bg-[#080808] text-white py-28">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-center text-yellow-500 uppercase tracking-[6px]">
          Why Choose Us
        </p>

        <h2 className="text-center text-5xl font-bold mt-4">
          Experience True Luxury
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center hover:border-yellow-500 transition duration-500 hover:-translate-y-2"
            >
              <div className="text-6xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-8">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}