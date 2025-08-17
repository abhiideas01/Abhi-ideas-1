import { RiSofaLine } from "react-icons/ri";
import { HiOutlineLightBulb } from "react-icons/hi2";
import { LuPhoneCall } from "react-icons/lu";
import { FaCube } from "react-icons/fa";

const features = [
  {
    icon: <RiSofaLine aria-hidden="true" />,
    text: "Up to 45% off at 350+ furniture stores",
  },
  {
    icon: <HiOutlineLightBulb aria-hidden="true" />,
    text: "Concepts from multiple top designers",
  },
  {
    icon: <LuPhoneCall aria-hidden="true" />,
    text: "One-on-one interior design consultation",
  },
  {
    icon: <FaCube aria-hidden="true" />,
    text: "3D model & design layout",
  },
];

const Feature = () => {
  return (
    <section
      className="text-center py-20 px-4 sm:px-6 md:px-10 my-6 bg-[#EAE7DC] mx-4 sm:mx-6 md:mx-10 rounded-xl shadow-xl"
      aria-labelledby="features-title"
    >
      {/* Section Heading */}
      <h3
        className="text-2xl sm:text-3xl md:text-4xl font-Play font-semibold text-[#1C1C1C] pb-2 tracking-wide"
      >
        Work With The Finest Interior Designers
      </h3>

      {/* Features List */}
      <ul className="mt-12 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 font-Int text-[#1C1C1C]">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex flex-col items-center text-center max-w-[240px] mx-auto px-2"
          >
            {/* Icon */}
            <div
              className="text-[#C2A356] text-4xl sm:text-5xl mb-3"
              role="presentation"
            >
              {feature.icon}
            </div>
            {/* Description */}
            <p className="text-sm sm:text-base pt-1 leading-snug">
              {feature.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Feature;
