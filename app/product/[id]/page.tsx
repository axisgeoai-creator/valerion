import { notFound } from "next/navigation";

import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import ProductDetails from "../../../components/product/ProductDetails";

import { products } from "../../../data/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="bg-black text-white min-h-screen pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-8">

          <ProductDetails
            product={product}
          />

        </div>
      </main>

      <Footer />
    </>
  );
}