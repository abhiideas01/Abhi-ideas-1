"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";

interface Project {
  id: string;
  thumbnail: string;
  title: string;
  type: string;
  location: string;
}

interface PortfolioCardProps {
  project: Project;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <Link href={`/portfolio/${project.id}`}>
      <article
      className="max-w-md bg-[#EAE7DC] rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-500 border border-[#D8D5CB]"
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="relative h-72 overflow-hidden">
        <Image
          src={project.thumbnail}
          alt={`Thumbnail of ${project.title}`}
          fill
          className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

      <div className="p-6 space-y-6">
        <header>
          <h2
            id={`project-title-${project.id}`}
            className="text-2xl font-semibold font-Play text-[#1C1C1C] tracking-wide"
          >
            {project.title}
          </h2>
        </header>
        <p className="text-md font-Int text-gray-700">
          <span className="font-semibold text-[#1C1C1C]">Location:</span>{" "}
          {project.location}
        </p>
          <p
            className="inline-flex items-center px-4 py-2 bg-[#1C1C1C] text-white uppercase text-sm tracking-wide transition duration-300 hover:bg-[#000]"
            aria-label={`View project: ${project.title}`}
          >
            View Project
            <FiArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
          </p>        
      </div>
    </article>
    </Link>
  );
}
