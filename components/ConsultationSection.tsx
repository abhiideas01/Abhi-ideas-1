import React from "react";
import Image from "next/image";

const ConsultationSection: React.FC = () => {
  return (
    <section className="py-16 max-w-8xl mx-2 p-8 bg-[#f6f3ef] ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="relative w-full max-w-xl mx-auto">
          <div className="absolute top-6 left-6 w-[450px] h-[400px] border border-gray-400 z-0" />
          <div className="relative w-[450px] h-[300px] z-10 mx-auto top-18">
            <Image
              src="/R.jpg"
              alt="Interior Designer"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <div className="flex flex-col justify-start space-y-6 top-18">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl lg:text-3xl font-bold text-gray-800 mb-4">
              READY TO GET STARTED?
            </h1>
            <h2 className="text-lg lg:text-xl font-medium text-gray-600 mb-8">
              Best Interior Designer Perth
            </h2>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Before we get started on the renovation, an initial consultation
              is required to scope out the space and collect your ideas. This
              consultation can be booked and purchased below.
            </p>
          </div>
          <div className="space-y-4 text-center lg:text-left">
            <p className="text-gray-700 font-medium text-base">
              Contact us today 0410 600 489
            </p>
            <p className="text-gray-700 font-medium text-base">
              Cost $880 incl gst for 120 minutes consultation
            </p>
          </div>
          <div className="flex justify-center lg:justify-start">
            <button className="bg-[#1c232e] uppercase text-white px-10 py-3 mt-4 hover:bg-[#1f2c40] transition-colors w-full md:w-auto">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;
