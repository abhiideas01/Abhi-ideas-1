"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import projects from "@/app/lib/projects.json";
import PortfolioCard from "@/components/ui/PortfolioCard";

interface Project {
  id: string;
  thumbnail: string;
  title: string;
  text?: string;
  type: string;
  location: string;
  description: string;
  images: string[];
}

interface HomecardProps {
  project: Project;
}

// Individual Project Card for Desktop View
function Homecard({ project }: HomecardProps) {
  return (
    <div className="py-4 md:py-0">
      <Link href={`/portfolio/${project.id}`} className="group block">
        <div className="relative w-full overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
          <Image
            src={project.thumbnail}
            alt={project.text || project.title || "Interior project image"}
            height={500}
            width={500}
            className="h-96 w-full object-cover transition duration-300 group-hover:brightness-90"
            priority
          />
          {/* Hover Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-lg font-medium border-b-2 px-1">
              View Project
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

// Main Section for Home Projects
export default function HomeProjectCard() {
  return (
    <div className="text-center font-Play py-16 bg-white  transition-colors duration-500">
      {/* Section Title */}
      <h3 className="text-2xl sm:text-3xl md:text-4xl  font-semibold">
        Explore Our Interior Design Projects
      </h3>

      {/* Project Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 my-10 mx-2 gap-6 px-4 sm:px-6 md:px-0">
        {projects.slice(0, 5).map((project) => (
          <div key={String(project.id)}>
            {/* Mobile View - Uses Smaller Card */}
            <div className="block md:hidden">
              <PortfolioCard project={{ ...project, id: String(project.id) }} />
            </div>

            {/* Desktop View - Uses Larger Hover Card */}
            <div className="hidden md:block">
              <Homecard project={{ ...project, id: String(project.id) }} />
            </div>
          </div>
        ))}
      </section>

      {/* CTA Button */}
      <Link
        href="/portfolio"
        className="inline-block px-12 py-3 mt-6 text-md font-semibold font-Int border-2 border-zinc-900  text-zinc-900 hover:bg-zinc-900  hover:text-white  rounded-full transition-all duration-300"
      >
        Explore More Projects
      </Link>
    </div>
  );
}