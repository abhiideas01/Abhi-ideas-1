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
      <section className="flex flex-col lg:flex-row items-center justify-center gap-10 px-4 sm:px-8 md:px-16 lg:px-24 py-16">
        {/* Image */}
        <div className="w-full lg:w-[40%] max-w-md">
          <Image
            src="/self.jpg"
            alt="Abhijit"
            width={650}
            height={750}
            className="w-full h-auto object-cover shadow-xl border-4 border-[#1C1C1C]/80 rounded-sm"
          />
        </div>

        {/* Text */}
        <div className="w-full lg:w-[60%] bg-[#EAE7DC] p-6 md:p-10 shadow-lg hover:shadow-xl rounded-2xl transition duration-300">
          <h2 className="text-2xl sm:text-4xl font-bold font-Play uppercase mb-2">Meet Abhijit</h2>
          <p className="uppercase text-sm text-gray-600 font-Int mb-6">Founder & Lead Designer</p>
          <div className="space-y-6 text-base md:text-lg text-justify font-Int text-gray-800">
            <p>
              <strong className="tracking-wide text-xl text-[#1C1C1C] ">What inspires me?</strong><br />
              Bringing imagination to life. I’m inspired by turning dreams into built realities — crafting spaces that move people and evoke emotion.
            </p>
            <p>
              <strong className="tracking-wide text-xl text-[#1C1C1C] ">My design mantra?</strong><br />
              Design with purpose, build with precision, and finish with soul. Every element reflects timeless elegance and client vision.
            </p>
          </div>
        </div>
      </section>
      <Services/>
      
    </main>
  );
};

export default About;
