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
      "Abhi Ideas is a one-stop provider of turnkey architectural solutions, managing every stage from concept and approvals to construction, interiors, and landscaping. With a single point of contact, they ensure smooth coordination, compliance, and a stress-free process. Their focus on quality and detail consistently delivers functional, aesthetic spaces that exceed client expectations.",
  },
  {
    question: "Where is Abhi Ideas based?",
    answer: "Abhi Ideas is based in Nagpur, India.",
  },
  {
    question: "What is a turnkey interior solution?",
    answer:
      "A turnkey interior solution is an all-in-one service where a single firm manages the entire project—from design and approvals to construction, interiors, and furniture. The client simply “turns the key” to a ready-to-use space, enjoying a hassle-free process with one point of contact, assured quality, timely delivery, and budget control.",
  },
  {
    question: "Do you design both residential and commercial spaces?",
    answer:
      "We design both residential and commercial spaces, offering turnkey solutions from concept to final fit-out. Whether it’s a personalized home or a functional, brand-aligned office, we manage every detail—design, civil works, interiors, and furniture—for a seamless, ready-to-use space.",
  },
  {
    question: "How can I start a project with Abhi Ideas?",
    answer:
      "Starting a project with Abhi Ideas begins with a consultation to understand your vision and requirements. The team then provides 3D designs and options for approval, followed by material selection and scheduling. Once finalized, they handle the entire execution—construction, renovation, and installation—while keeping you updated until a smooth handover.",
  },
  {
    question: "What makes Abhi Ideas different?",
    answer:
      "Abhi Ideas offers a true turnkey solution—handling everything from design and approvals to construction, interiors, and landscaping. With one point of contact, clients get seamless coordination, assured quality, and a stress-free path to their envisioned space.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="h-auto flex items-center justify-center px-4 py-20 bg-[#EAE7DC]">
      <div className="w-full max-w-2xl">
        <h3 className="text-2xl  sm:text-3xl md:text-4xl font-Play font-semibold text-[#1c1c1c] pb-12 text-center tracking-wide">
          Frequently Asked Questions
        </h3>

        <dl className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border border-gray-300 shadow-sm transition-all duration-300 hover:shadow-md ${
                openIndex === index ? "bg-[#f7f5f0] shadow-md" : "bg-[#f7f5f0]"
              }`}
            >
              <dt>
                <button
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-${index}`}
                  className="w-full py-5 px-6 flex items-center justify-between text-left text-base sm:text-lg font-medium focus:outline-none transition-all cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <span
                    className={`${
                      openIndex === index ? "text-[#1c1c1c]" : "text-gray-700"
                    }`}
                  >
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <FiMinus className="text-xl text-[#1c1c1c]" />
                  ) : (
                    <FiPlus className="text-xl text-gray-600" />
                  )}
                </button>
              </dt>
              <dd
                id={`faq-${index}`}
                className={`px-6 overflow-hidden text-gray-600 text-sm sm:text-base transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-[500px] py-4" : "max-h-0 py-0"
                }`}
                style={{ transitionProperty: "max-height, padding" }}
              >
                <p className="leading-relaxed">{faq.answer}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default FAQ;
