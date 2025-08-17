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

function ReviewComponent() {
  return (
    <section
      className="py-16 px-4 sm:px-8 md:px-16 lg:px-36 bg-black/60  
      bg-[url(/unsplash.jpg)] bg-cover bg-center bg-blend-multiply text-[#1c1c1c]"
      aria-labelledby="client-reviews-heading"
    >
      <div className="max-w-5xl mx-auto text-center mb-12 text-[#EAE7DC]  tracking-wide ">
        <h2
          id="client-reviews-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-Play font-semibold"
        >
          What Our Clients Say
        </h2>
        <p className="text-sm sm:text-base mt-3  font-Play ">
          Real words from real people we’ve worked with.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 font-Int">
        {reviews.map((review, index) => (
          <article
            key={index}
            className="p-8 rounded-lg bg-[#EAE7DC]  shadow-2xl"
            aria-label={`Client review by ${review.name}`}
          >
            <p className="text-sm sm:text-base leading-relaxed">
              “{review.message}”
            </p>
            <p className="mt-4 text-sm uppercase text-right text-gray-800 italic">
              — {review.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ReviewComponent;
