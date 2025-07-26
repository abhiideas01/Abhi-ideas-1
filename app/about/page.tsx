"use client";
import React from "react";
import Image from "next/image";
import TopSection from "@/components/ui/TopSection";

const About = () => {
  return (
    <main className="leading-relaxed text-[#1C1C1C]">
      {/* Hero */}
      <TopSection title="About Us" />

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
          <p className="uppercase text-sm text-gray-600 font-Inter mb-6">Founder & Lead Designer</p>
          <div className="space-y-6 text-base md:text-lg text-justify font-Inter text-gray-800">
            <p>
              <strong className="uppercase text-[#1C1C1C] font-Play">What inspires me?</strong><br />
              Bringing imagination to life. I’m inspired by turning dreams into built realities — crafting spaces that move people and evoke emotion.
            </p>
            <p>
              <strong className="uppercase text-[#1C1C1C] font-Play">My design mantra?</strong><br />
              Design with purpose, build with precision, and finish with soul. Every element reflects timeless elegance and client vision.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 px-4 sm:px-8 md:px-12 lg:px-24 ">
        <div className="max-w-5xl mx-auto mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-Play mb-4">A Turnkey Approach</h2>
          <p className="text-base md:text-lg text-gray-700 font-Play">
            We don’t just design or build — we deliver complete environments from the ground up.
            Our philosophy is rooted in function, precision, and emotion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          {[
            {
              title: "Architectural Design",
              desc: "From concept to blueprint, we shape forms that express individuality and purpose — rooted in both creativity and technical clarity."
            },
            {
              title: "Construction & Management",
              desc: "We ensure projects rise with structural integrity, on-time execution, and skilled craftsmanship from foundation to finish."
            },
            {
              title: "Interior Solutions",
              desc: "Every fitting and finish is precisely curated to reflect harmony, usability, and a sense of identity that lasts."
            }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#EAE7DC] rounded-xl py-10 px-6 shadow-md hover:shadow-xl transition duration-300 font-Inter"
            >
              <h3 className="text-center text-base md:text-lg font-bold uppercase mb-4">
                {item.title}
              </h3>
              <p className="text-justify text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Visuals */}
      <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {[
          {
            src: "https://res.cloudinary.com/dhkxu4caj/image/upload/v1751965381/R-7_1_gtiycy.jpg",
            alt: "Interior Design"
          },
          {
            src: "/R-16.jpg",
            alt: "Home Interior"
          }
        ].map((img, i) => (
          <div key={i} className="relative w-full aspect-[4/5] rounded-md overflow-hidden shadow-lg">
            <Image src={img.src} alt={img.alt} fill className="object-cover" />
          </div>
        ))}
      </section>
    </main>
  );
};

export default About;
