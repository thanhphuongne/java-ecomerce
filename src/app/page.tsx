import Hero from "@/components/ui/Hero";
import ProductGrid from "@/components/ui/ProductGrid";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-semibold tracking-wider uppercase text-sm">Curated For You</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">Latest Arrivals</h2>
          <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full" />
        </div>

        <ProductGrid />
      </section>
    </div>
  );
}
