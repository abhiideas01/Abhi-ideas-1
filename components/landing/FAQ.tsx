"use client";

import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What services does Abhi Ideas provide?",
    answer:
      "We offer architectural design, building construction, project management, and turnkey interior solutions—from concept to completion.",
  },
  {
    question: "Where is Abhi Ideas based?",
    answer:
      "We’re located in Nagpur, India, and serve clients across the region with creative, sustainable design.",
  },
  {
    question: "What is a turnkey interior solution?",
    answer:
      "It means we handle everything—from design and material sourcing to execution—delivering a ready-to-use space.",
  },
  {
    question: "Do you design both residential and commercial spaces?",
    answer:
      "Absolutely. Whether it’s a home, office, or retail space, we create tailored designs to match your goals.",
  },
  {
    question: "How can I start a project with Abhi Ideas?",
    answer:
      "Just contact us to book a consultation. We’ll understand your vision, inspect your space, and guide you through the next steps.",
  },
  {
    question: "What makes Abhi Ideas different?",
    answer:
      "Our client-first mindset, refined aesthetic, and commitment to quality craftsmanship ensure timeless results.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="h-auto flex items-center justify-center px-4 py-20 bg-[#EAE7DC]">
      <div className="w-full max-w-xl">
        <h3 className="text-2xl sm:text-3xl md:text-4xl text-[#1c1c1c] font-semibold font-Play pb-10 text-center tracking-wide">
          Frequently Asked Questions
        </h3>

        <dl className="space-y-1 font-Int">
          {faqData.map((faq, index) => (
            <div key={index} className="border-t border-gray-400">
              <dt>
                <button
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-${index}`}
                  className="w-full py-5 flex items-center justify-between text-left text-base sm:text-lg font-medium focus:outline-none transition-all cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-black">{faq.question}</span>
                  {openIndex === index ? (
                    <FiMinus className="text-xl text-black" />
                  ) : (
                    <FiPlus className="text-xl text-black" />
                  )}
                </button>
              </dt>
              <dd
                id={`faq-${index}`}
                className={`transition-all duration-300 ease-in-out overflow-hidden text-gray-600 text-sm sm:text-base ${
                  openIndex === index ? "max-h-[500px] py-2" : "max-h-0 py-0"
                }`}
                style={{ transitionProperty: "max-height, padding" }}
              >
                <p className="pb-4">{faq.answer}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default FAQ;
