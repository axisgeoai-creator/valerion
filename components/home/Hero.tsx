import Image from "next/image";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-[#120b05] to-black">

      {/* Golden Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="max-w-7xl mx-auto px-8 pt-40 pb-24">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <div>

            <p className="uppercase tracking-[8px] text-yellow-500">
              Luxury Perfumes
            </p>

            <h1 className="text-7xl lg:text-8xl font-bold text-white leading-tight mt-8">
              Crafted
              <br />
              To Define
              <br />
              You
            </h1>

            <p className="text-gray-400 text-xl mt-8 leading-9 max-w-xl">
              Experience premium fragrances inspired by elegance,
              confidence and timeless luxury.
            </p>

            <div className="flex gap-6 mt-12">

              <Button>
                Shop Now
              </Button>

              <Button variant="outline">
                Explore
              </Button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center">

            {/* Gold Glow */}
            <div className="absolute w-[520px] h-[520px] rounded-full bg-yellow-500/20 blur-[120px]" />

            {/* Perfume Image */}

            <div className="relative z-10">

              <Image
                src="/images/whisky-wood.jpg"
                alt="VALÉRION Whisky Wood"
                width={430}
                height={650}
                priority
                className="rounded-3xl shadow-[0_0_60px_rgba(255,200,0,0.35)] hover:scale-105 transition duration-500"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}