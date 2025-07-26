"use client";
import Image from "next/image";
import React from "react";

const services = [
  {
    title: "Kitchen Renovations",
    image: "/project (4).jpg", 
  },
  {
    title: "Bathroom Renovations",
    image: "/Bathroom.jpg",
  },
  {
    title: "Full Home Renovations",
    image: "/project (5).jpg",
  },
  {
    title: "Interior Styling Packages",
    image: "/project (1).jpg",
  },
  {
    title: "Bedroom Renovations",
    image: "/Bedroom.jpg",
  },
  {
    title: "Laundry Renovations",
    image: "/Laundry Renovations.jpg",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-white py-16 px-4">
      <h2 className="text-2xl font-semibold text-center mb-10">VIEW ALL SERVICES</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative h-[300px] group overflow-hidden shadow-lg cursor-pointer"
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-center">
              <h3 className="text-xl font-semibold px-4">{service.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
