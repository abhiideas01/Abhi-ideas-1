import Form from "@/components/ui/Form";
import TopSection from "@/components/ui/TopSection";
import React from "react";

function Contact() {
  return (
    <section className="w-full">
      <TopSection title="Contact" />

      <div className="w-full min-h-fit py-16 px-4 sm:px-8 flex flex-col items-center">
        {/* Contact Info */}
        <div className="mb-12 text-center space-y-2 font-Int text-base text-[#1C1C1C]">
          <h1 className="text-3xl md:text-4xl font-Play font-medium uppercase mb-2 tracking-wide">
            Project Enquiries
          </h1>
          <p>
            <strong>Call:</strong> +91 91751 35915
          </p>
          <p>
            <strong>Email:</strong> design@abhiideas.com
          </p>
          <p>
            <strong>Location:</strong> 2nd Floor, Ghole Bhawan, Medical Chowk, Nagpur, Maharashtra 440003
          </p>
        </div>

        {/* Form + Schedule Section */}
        <div className="flex flex-col lg:flex-row w-full max-w-7xl bg-[#EAE7DC] p-6 sm:p-8 md:p-10 gap-8 rounded-md">
          {/* Form Section */}
          <div className="w-full lg:w-1/2">
            <div className="p-4 sm:p-6 border border-[#1C1C1C] h-full rounded">
              <Form />
            </div>
          </div>

          {/* Schedule Meeting Section */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-start p-4 sm:p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-Play font-medium mb-4 tracking-wide">
              Schedule a Meeting
            </h2>
            <p className="font-Int text-base text-justify mb-6 text-[#1C1C1C]">
              Prefer to pick a time that works for you? Click below to book
              directly on our calendar.
            </p>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://calendly.com/abhiideas-co/30min"
              className="border border-[#1C1C1C] tracking-wide px-6 py-3 font-Int font-medium hover:bg-[#1C1C1C] hover:text-white transition-all duration-300 rounded-full"
            >
              Schedule a Meeting
            </a>
          </div>
        </div>
      </div>

      {/* Embedded Google Map */}
      <div className="w-full h-[50vh] md:h-[80vh] relative px-4 sm:px-8 pb-16">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.8092395223885!2d79.09451957523667!3d21.132312480550037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c1d3cb244c5f%3A0x65c7e93a062a7c17!2sAbhi%20Ideas!5e0!3m2!1sen!2sin!4v1719730279624!5m2!1sen!2sin"
          className="w-full h-full border-0 rounded-md"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Abhi Ideas Location"
        />
      </div>
    </section>
  );
}

export default Contact;
