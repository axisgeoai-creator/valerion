export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      city: "Delhi",
      review:
        "Absolutely amazing fragrance. Long lasting and premium quality. Everyone keeps asking which perfume I'm wearing.",
    },
    {
      name: "Aman Verma",
      city: "Mumbai",
      review:
        "Packaging feels ultra premium. The bottle design is stunning and the fragrance lasts the whole day.",
    },
    {
      name: "Priya Mehta",
      city: "Bangalore",
      review:
        "Luxury experience from unboxing to fragrance. Worth every rupee.",
    },
  ];

  return (
    <section className="bg-black text-white py-28">

      <div className="max-w-7xl mx-auto px-8">

        <p className="text-yellow-500 uppercase tracking-[8px] text-center">
          Customer Reviews
        </p>

        <h2 className="text-5xl font-bold text-center mt-5">
          Loved By Thousands
        </h2>

        <p className="text-gray-400 text-center mt-6 max-w-3xl mx-auto">
          Our customers trust VALÉRION for its premium quality,
          luxurious fragrance and long-lasting performance.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {reviews.map((item, index) => (

            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 hover:border-yellow-500 transition duration-500"
            >

              <div className="text-yellow-500 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300 leading-8 mt-8">
                "{item.review}"
              </p>

              <div className="mt-10">

                <h3 className="text-2xl font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  {item.city}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}