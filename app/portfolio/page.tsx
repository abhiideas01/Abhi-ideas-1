import Portfolio from "@/components/Portfolio";
import TopSection from "@/components/ui/TopSection";
import Link from "next/link";

const PortfolioPage = () => {
  return (
    <main className="w-full">
      {/* Top Hero Section */}
      <TopSection title="Portfolio" />

      {/* Portfolio Grid Section */}
      <section className="flex justify-center py-12 md:py-16 px-4 sm:px-6 lg:px-10">
        <Portfolio />
      </section>

      {/* Call To Action */}
      <section className="flex flex-col items-center text-center py-16 px-4 sm:px-6 lg:px-12 bg-[#eadcdc66]">
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#333333] font-Play italic mb-8">
          Let&apos;s Design Together
        </h2>
        <Link
          href="/contact"
          className="px-8 sm:px-12 py-3 text-sm sm:text-base md:text-lg font-Int border-2 border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white text-[#1C1C1C] transition-all duration-300 shadow-sm hover:shadow-md"
          aria-label="Navigate to contact page"
        >
          Contact Now
        </Link>
      </section>
    </main>
  );
};

export default PortfolioPage;
