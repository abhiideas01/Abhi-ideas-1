"use client";

import { Brush, Code, Rocket } from "lucide-react";

const services = [
  {
    title: "Architectural Design",
    description:
      "From initial concept to detailed blueprints, we craft unique and functional designs that reflect your vision and enhance the surrounding environment.",
    icon: Brush,
  },
  {
    title: "Building Construction & Management",
    description:
      "We oversee robust construction processes, ensuring structural integrity, quality craftsmanship, and timely delivery.",
    icon: Code,
  },
  {
    title: "Turnkey Interior Solutions",
    description:
      "Providing interior fit-outs with every detail carefully planned and installed, focusing on aesthetics, functionality, and finer touches that make a space remarkable.",
    icon: Rocket,
  },
];

export default function Services() {
  return (
    <section className="px-4 sm:px-8 md:px-16 py-16 sm:py-20 bg-[#EAE7DC]">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-Play font-semibold uppercase mb-3 tracking-wide text-[#1C1C1C]">
          Our Expertise
        </h2>

        <p className="font-Int text-sm sm:text-base md:text-lg text-zinc-600 mb-12 sm:mb-16 leading-relaxed max-w-2xl mx-auto">
          Everything you need to build and scale your brand — all in one place.
        </p>

        {/* Cards Grid */}
        <div className="grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {services.map(({ title, description, icon: Icon }, index) => (
            <div
              key={index}
              className="group flex flex-col items-center text-center border border-[#E2DFD7] bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-[#C2A356] transition-all"
            >
              {/* Icon Container */}
              <div className="mb-5 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#F3ECD4] to-[#B9AD8B] text-zinc-800 shadow-md">
                <Icon size={24} className="sm:w-[28px] sm:h-[28px]" />
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#1C1C1C] mb-2 sm:mb-3">
                {title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}