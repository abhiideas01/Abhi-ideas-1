'use client';

import React from 'react';

const reviews = [
  {
    message:
      "The team truly listened to what I wanted and translated it into a design I love living in. Professional, thoughtful, and easy to work with.",
    name: "Kalyani",
  },
  {
    message:
      "Every detail was handled with care and precision. The final result was exactly what we envisioned—if not better.",
    name: "Rahul",
  },
  {
    message:
      "They balanced functionality with design perfectly. Our space feels open, warm, and timeless.",
    name: "Anjali",
  },
  {
    message:
      "From planning to execution, the process was smooth. I always felt informed and heard throughout.",
    name: "Vikram",
  },
];

export default function ReviewComponent() {
  return (
    <section
      className="relative py-20 px-6 sm:px-12 md:px-20 lg:px-32 
                 bg-white overflow-hidden"
      aria-labelledby="client-reviews-heading"
    >
      {/* Soft Glow Blobs */}
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full blur-[100px] 
                      bg-[#EAE7DC]/60 shadow-[0_0_60px_30px_rgba(194,163,86,0.15)]" />
      <div className="absolute -bottom-40 -right-32 w-[400px] h-[400px] rounded-full blur-[100px] 
                      bg-[#EAE7DC]/80 shadow-[0_0_60px_30px_rgba(194,163,86,0.15)]" />

      {/* Heading */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-16">
        <h2
          id="client-reviews-heading"
          className="text-3xl sm:text-4xl font-Play font-semibold text-zinc-900"
        >
          What Our Clients Say
        </h2>
        <p className="font-Int text-base sm:text-lg mt-3 text-zinc-600">
          Real words from real people we’ve worked with.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="relative z-10 grid gap-8 sm:grid-cols-2 font-Int">
        {reviews.map((review, index) => (
          <article
            key={index}
            className="p-8 rounded-2xl border border-zinc-200 
                       bg-white/90 backdrop-blur-sm 
                       shadow-[0_4px_20px_rgba(0,0,0,0.08)] 
                       hover:shadow-[0_8px_28px_rgba(194,163,86,0.25)] 
                       hover:-translate-y-1 transition-all"
            aria-label={`Client review by ${review.name}`}
          >
            <p className="text-base leading-relaxed text-zinc-800">
              “{review.message}”
            </p>
            <p className="mt-4 text-sm uppercase text-right text-[#C2A356] italic">
              — {review.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
