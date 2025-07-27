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
    <article
      className="max-w-md bg-[#eadcdc66] rounded-2xl shadow-xl overflow-hidden group cursor-pointer "
      aria-labelledby={`project-title-${project.id}`}
    >
      {/* Image Section */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={project.thumbnail}
          alt={`Thumbnail of ${project.title}`}
          fill
          className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
          priority
        />
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-5">
        <header>
          <h2
            id={`project-title-${project.id}`}
            className="text-2xl font-semibold font-Play text-[#1C1C1C]"
          >
            {project.title}
          </h2>
        </header>

        <div className="space-y-5 text-md font-Int ">
          <p>
            <span className="font-semibold">Location:</span>{" "}
            <span className="text-gray-600">{project.location}</span>
          </p>

          <Link
            href={`/portfolio/${project.id}`}
            className="inline-flex items-center px-4 py-2 bg-[#1C1C1C] text-white uppercase text-sm tracking-wide transition duration-300 hover:bg-[#333]"
            aria-label={`View project: ${project.title}`}
          >
            View Project
            <FiArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
