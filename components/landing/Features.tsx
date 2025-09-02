import { PiTimer } from "react-icons/pi";
import { MdOutlineDesignServices } from "react-icons/md";
import { SiTicktick } from "react-icons/si";
import { FaUsersGear } from "react-icons/fa6";
import { GoPlay } from "react-icons/go";
import { PiCompassTool } from "react-icons/pi";

const features = [
  {
    icon: <PiTimer aria-hidden="true" />,
    text: <>Project Management <br /> &  Collaboration</> ,
  },
  {
    icon: <PiCompassTool aria-hidden="true" />,
    text: <>Technical  & <br />Engineering Collaboration</>,
  },
  {
    icon: <MdOutlineDesignServices aria-hidden="true" />,
    text: "Design & Visualization",
  },
  {
    icon: <SiTicktick aria-hidden="true" />,
    text: <>Approval &<br />Regulatory Compliance</>,
  },
  {
    icon: <FaUsersGear aria-hidden="true" />,
    text: <>Project Material  &<br />Vendor Management</>,
  },
  {
    icon: <GoPlay aria-hidden="true" />,
    text: <>Execution  & <br />Construction Management</>,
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
      <ul className="mt-12 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-10 md:gap-12 font-Int text-[#1C1C1C]">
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
