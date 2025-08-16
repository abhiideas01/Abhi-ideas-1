import Portfolio from "@/components/Portfolio";
import TopSection from "@/components/ui/TopSection";
import ongoings from "@/app/lib/ongoing.json"
import Link from "next/link";

const PortfolioPage = () => {
  return (
    <main className="w-full">
      {/* Top Hero Section */}
      <TopSection title="Portfolio" />
      <section className="pt-12 md:pt-16">
        <p className="max-w-6xl mx-auto text-base sm:text-lg text-center leading-8 sm:leading-9 font-Int text-[#333333] mb-12 px-6 sm:px-12 lg:px-20 tracking-wide">
          Discover our proven expertise through a curated showcase of both ongoing and completed projects. <br />
          We specialize in 
          <span className="font-semibold text-[#1C1C1C]"> architectural design</span>, 
          <span className="font-semibold text-[#1C1C1C]"> civil construction</span>, and 
          <span className="font-semibold text-[#1C1C1C]"> interior design & execution</span> — 
          delivering excellence at every stage, from concept and approvals to the finishing touches that bring each vision to life.
        </p>

            {/* Portfolio Grid Section */}
        <section className="flex justify-center  px-4 sm:px-6 lg:px-10">
            <Portfolio />
        </section>

        <section className="w-full px-4 sm:px-6 md:px-10 lg:px-26 py-16 ">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-Play italic text-center text-[#2C2C2C] mb-12 tracking-wide">
            Upcoming & Ongoing Projects
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto ">
            {ongoings.map((ongoing, index) => (
          <div
            key={index}
            className="group bg-white shadow-sm hover:shadow-lg transition-all duration-300 p-5 rounded-lg border border-[#E5E5E5]"
          >
            <h3 className="text-base sm:text-lg text-[#1C1C1C] leading-relaxed">
              <span className="font-semibold text-[#B77B57] transition-colors duration-300">
                • {ongoing.name}
              </span>{" "}
                - {ongoing.description}
            </h3>
          </div>
          ))}
          </div>
        </section>

        {/* Call To Action */}
        <section className="flex flex-col items-center text-center py-16 px-4 sm:px-6 lg:px-12 bg-[#EAE7DC]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#2C2C2C] font-Play italic mb-6 tracking-wide">
            Let&apos;s Design Together
          </h2>
          <Link
          href="/contact"
          className="px-8 sm:px-12 py-3 text-sm sm:text-base md:text-lg font-Int border-2 border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white text-[#1C1C1C] transition-all duration-300 shadow-sm hover:shadow-lg rounded-full"
          aria-label="Navigate to contact page"
          >
            Contact Now
          </Link>
        </section>
      </section>
    </main>
  );
};

export default PortfolioPage;
