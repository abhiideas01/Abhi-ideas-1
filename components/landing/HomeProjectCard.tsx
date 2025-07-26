"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import projects from "@/app/lib/projects.json";

// Individual Card Component
function Homecard({ project }) {
  return (
    <div className="py-4 md:py-0">
      <Link href={`/portfolio/${project.id}`}>
        <div className="font-Int group block relative w-full overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
          <Image
            src={project.thumbnail}
            alt={project.text || project.title || "Interior project image"}
            height={500}
            width={500}
            className="h-96 w-full object-cover transform transition duration-300 group-hover:brightness-90"
            priority
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-lg border-b-2 px-1">
              View Project
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

// Grid Section Component
function HomeProjectCard() {
  return (
    <div className="text-center font-Play py-16">
      <h3 className="text-2xl sm:text-3xl md:text-4xl text-[#1C1C1C]">
        Explore our Interior Design Projects
      </h3>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 my-10 overflow-hidden">
        {projects.slice(0, 5).map((project, index) => (
          <div key={project.id} className={index > 2 ? "hidden md:block" : ""}>
            <Homecard project={project} />
          </div>
        ))}
      </section>

      <Link
        href="/portfolio"
        className="px-12 py-3 mt-10 text-md font-semibold font-Int border-2 border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#EAEAEA] text-[#1C1C1C] cursor-pointer transition-all duration-300"
      >
        Explore More Projects
      </Link>
    </div>
  );
}

export default HomeProjectCard;
