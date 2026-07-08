import Image from "next/image";

export default function BrandStory() {
  return (
    <section className="bg-[#090909] text-white py-28">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div className="relative">

            <div className="absolute w-[500px] h-[500px] rounded-full bg-yellow-500/20 blur-[120px]" />

            <div className="relative z-10">

              <Image
                src="/images/whisky-wood.jpg"
                alt="VALÉRION"
                width={550}
                height={700}
                className="rounded-3xl"
              />

            </div>

          </div>

          {/* Right */}

          <div>

            <p className="uppercase tracking-[8px] text-yellow-500">
              Our Story
            </p>

            <h2 className="text-6xl font-bold mt-6 leading-tight">
              Luxury
              <br />
              Crafted
              <br />
              To Inspire
            </h2>

            <p className="text-gray-400 mt-8 leading-9 text-lg">
              VALÉRION was created for people who appreciate timeless
              elegance. Every fragrance is carefully crafted using
              premium ingredients and inspired by confidence,
              sophistication and luxury.
            </p>

            <div className="grid grid-cols-2 gap-8 mt-16">

              <div>
                <h3 className="text-5xl font-bold text-yellow-500">
                  50K+
                </h3>

                <p className="text-gray-400 mt-3">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-bold text-yellow-500">
                  100+
                </h3>

                <p className="text-gray-400 mt-3">
                  Cities Served
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-bold text-yellow-500">
                  24H
                </h3>

                <p className="text-gray-400 mt-3">
                  Long Lasting
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-bold text-yellow-500">
                  99%
                </h3>

                <p className="text-gray-400 mt-3">
                  Customer Satisfaction
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}