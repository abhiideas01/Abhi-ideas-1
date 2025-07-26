'use client';

import projects from "@/app/lib/projects.json";
import Link from 'next/link';
import { FaArrowLeftLong } from "react-icons/fa6";
import Image from "next/image";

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

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const project: Project | undefined = projects.find((p) => p.id.toString() === id);

  if (!project) {
    return (
      <section className="h-screen bg-white flex items-center justify-center font-Int">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1c1c1c] mb-4">Project Not Found</h1>
          <Link href="/">
            <button className="text-[#1c1c1c] hover:underline">Back to Home</button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className=" text-[#1c1c1c]">
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <Image
          src={project.thumbnail}
          alt={project.title || project.text || "Project thumbnail"}
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16 space-y-14">
        {/* Back Button */}
        <div>
          <Link href="/portfolio">
            <div className="flex items-center font-Int gap-2 text-[#1c1c1c] hover:text-[#000000] transition-colors cursor-pointer w-fit">
              <FaArrowLeftLong className="h-5 w-5" />
              <span className="uppercase text-sm font-medium tracking-wide ">
                Back to Projects
              </span>
            </div>
          </Link>
        </div>

        {/* Project Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-Play text-[#1c1c1c]">
          {project.title || project.text}
        </h1>

        {/* Project Details */}
        <div className="bg-[#EAE7DC] p-8 rounded-xl shadow-xl font-Int ">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h4 className="text-md font-semibold  uppercase mb-1">Type</h4>
              <p className="text-base text-gray-800">{project.type}</p>
            </div>
            <div>
              <h4 className="text-md font-semibold uppercase mb-1">Location</h4>
              <p className="text-base text-gray-800">{project.location}</p>
            </div>
            <div>
              <h4 className="text-md font-semibold  uppercase mb-1">Description</h4>
              <p className="text-base text-gray-800">{project.description}</p>
            </div>
          </div>
        </div>

        {/* Project Images */}
        <div className="space-y-16">
          {/* Images 1 & 2 side by side */}
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="relative w-full lg:w-1/2 h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image src={project.images[0]} alt="Project image 1" fill className="object-cover transition-transform duration-300 hover:scale-105" />
            </div>
            <div className="relative w-full lg:w-1/2 h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image src={project.images[1]} alt="Project image 2" fill className="object-cover transition-transform duration-300 hover:scale-105" />
            </div>
          </div>

          {/* Image 3 full width */}
          <div className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-lg">
            <Image src={project.images[2]} alt="Project image 3" fill className="object-cover transition-transform duration-300 hover:scale-105" />
          </div>

          {/* Images 4 & 5 side by side */}
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="relative w-full lg:w-1/2 h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image src={project.images[3]} alt="Project image 4" fill className="object-cover transition-transform duration-300 hover:scale-105" />
            </div>
            <div className="relative w-full lg:w-1/2 h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image src={project.images[4]} alt="Project image 5" fill className="object-cover transition-transform duration-300 hover:scale-105" />
            </div>
          </div>

          {/* Image 6 full width */}
          <div className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-lg">
            <Image src={project.images[5]} alt="Project image 6" fill className="object-cover transition-transform duration-300 hover:scale-105" />
          </div>
        </div>
      </div>
    </section>
  );
}
