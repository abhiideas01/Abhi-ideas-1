"use client";

import { FaTv, FaSink, FaPaintRoller, FaCouch } from "react-icons/fa";
import { MdOutlineKitchen, MdOutlineMeetingRoom,MdDoorSliding , MdOutlineChildFriendly, MdOutlineTableChart } from "react-icons/md";
import { GiPrayerBeads, GiShower, GiCeilingLight } from "react-icons/gi";


const ServiceArea = () => {
  const services = [
    { icon: <FaTv size={40} />, label: "TV Unit" },
    { icon: <MdOutlineKitchen size={40} />, label: "Modular Kitchen" },
    { icon: <FaSink size={40} />, label: "Crockery Unit" },
    { icon: <GiPrayerBeads size={40} />, label: "Pooja Unit" },
    { icon: <MdDoorSliding size={40} />, label: "Wardrobe" },
    { icon: <MdOutlineMeetingRoom size={40} />, label: "Foyer Design" },
    { icon: <MdOutlineChildFriendly size={40} />, label: "Kids Bedroom" },
    { icon: <MdOutlineTableChart size={40} />, label: "Study Table" },
    { icon: <GiShower size={40} />, label: "Bathroom Design" },
    { icon: <GiCeilingLight size={40} />, label: "False Ceiling" },
    { icon: <FaCouch size={40} />, label: "Movable Furniture" },
    { icon: <FaPaintRoller size={40} />, label: "Wall Paint" },
  ];
  return (

    <>
    <section className="w-full py-16 ">
      <div className="max-w-6xl mx-auto px-4 text-center">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-Play font-semibold text-[#1C1C1C] pb-2 tracking-wide mb-10">
          Our Services
        </h2>

        <div className="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 gap-14">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center text-center space-y-2 mx-5"
            >
              <div className="text-[#C2A356] mb-2">{service.icon}</div>
              <p className="text-sm sm:text-base pt-1  md:font-semibold leading-snug">
                {service.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
    
  );
};

export default ServiceArea;