"use client";
import React from "react";
import Image from "next/image";
import TopSection from "@/components/ui/TopSection";
import Services from "@/components/Services";

const About = () => {
  return (
    <main className="leading-relaxed text-[#1C1C1C]">
      {/* Hero */}
      <TopSection title="About" />

      {/* Founder Section */}
      <section className="flex flex-col lg:flex-row items-center justify-center gap-12 px-4 sm:px-8 md:px-16 lg:px-40 py-20 ">
        
        {/* Image */}
        <div className="w-full lg:w-[40%] max-w-md relative group">
          {/* Glow effect on hover */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#C2A356] to-[#1C1C1C] rounded-md blur opacity-20 group-hover:opacity-35 transition duration-500"></div>
          <Image
            src="/self.jpg"
            alt="Abhijit"
            width={500}
            height={500}
            className="w-full h-auto object-cover shadow-2xl border-4 border-white rounded-md relative z-10"
          />
        </div>

        {/* Text */}
        <div className="w-full lg:w-[60%] bg-[#EAE7DC] p-8 md:p-12 shadow-lg hover:shadow-2xl rounded-2xl border border-[#d6d3c9] transition duration-300">
          <h2 className="text-3xl sm:text-4xl font-semibold font-Play uppercase mb-3 tracking-wide">
            Meet Abhijit
          </h2>
          <p className="uppercase text-sm text-gray-600 font-Int mb-8 tracking-[0.15em]">
            Founder & Lead Designer
          </p>

          <div className="space-y-8 text-base text-justify font-Int text-gray-800 leading-relaxed">
            <p>
              <span className="block text-lg font-semibold text-[#C2A356] mb-1">
                What inspires me?
              </span>
              Bringing imagination to life. I’m inspired by turning dreams into built realities — crafting spaces that move people and evoke emotion.
            </p>
            <p>
              <span className="block text-lg font-semibold text-[#C2A356] mb-1">
                My design mantra?
              </span>
              Design with purpose, build with precision, and finish with soul. Every element reflects timeless elegance and client vision.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <div className="pt-20 bg-white">
        <Services />
      </div>
    </main>
  );
};

export default About;
