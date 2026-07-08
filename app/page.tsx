import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import Featured from "../components/home/Featured";
import WhyChoose from "../components/home/WhyChoose";
import BestSeller from "../components/home/BestSeller";
import Testimonials from "../components/home/Testimonials";
import BrandStory from "../components/home/BrandStory";

export default function Home() {
  return (
    <>
      <Header />

      <main>

        <Hero />

        <Featured />

        <WhyChoose />

        <BrandStory />

        <BestSeller />

        <Testimonials />

      </main>

      <Footer />

    </>
  );
}