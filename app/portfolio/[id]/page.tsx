"use client";

import { useParams } from "next/navigation";
import projects from "@/app/lib/projects.json";
import Link from "next/link";
import { FaArrowLeft, FaMapMarkerAlt, FaInfoCircle, FaTag, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id.toString() === id);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  if (!project) {
    return (
      <section className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <Link href="/" className="hover:underline">Back to Home</Link>
        </div>
      </section>
    );
  }
  const allImages = [...project.images, project.thumbnail];

  return (
    <section>

      <div className="relative h-[75vh] w-full font-Play">
        <Image src={project.thumbnail} alt={project.title} fill className="object-cover brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <h1 className="absolute bottom-10 left-6 text-5xl font-semibold text-white">{project.title}</h1>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12 font-Int">

        <Link href="/portfolio" className="flex items-center gap-2 text-lg hover:underline border-black">
          <FaArrowLeft /> Back to Projects
        </Link>

        <div className="bg-[#EAE7DC] p-8 rounded-lg shadow">
          <div className="grid sm:grid-cols-2 gap-8">
            <div><strong className="flex items-center gap-2"><FaTag /> Type</strong><p>{project.type}</p></div>
            <div><strong className="flex items-center gap-2"><FaMapMarkerAlt /> Location</strong><p>{project.location}</p></div>
            <div className="sm:col-span-2"><strong className="flex items-center gap-2"><FaInfoCircle /> Description</strong><p className="text-justify">{project.description}</p></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {allImages.map((src, i) => (
            <div key={i} className="relative h-96 rounded-lg overflow-hidden shadow cursor-pointer" onClick={() => setModalIndex(i)}>
              <Image src={src} alt={`Project image ${i + 1}`} fill className="object-cover hover:scale-105 transition" />
            </div>
          ))}
        </div>
      </div>

      {modalIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" 
        onClick={() => setModalIndex(null)}>
          <div className="relative w-full max-w-5xl h-[85vh]">
            <Image src={allImages[modalIndex]} alt="Modal" fill className="object-contain" />

            <button className="absolute top-4 -right-12 text-white text-4xl" 
            onClick={(e) => { e.stopPropagation(); setModalIndex(null); }}>×</button>
            <button className="absolute -left-12 top-1/2 -translate-y-1/2 text-white text-3xl" 
            onClick={(e) => { e.stopPropagation(); setModalIndex((i) => (i! - 1 + allImages.length) % allImages.length); }}>
              <FaChevronLeft />
            </button>
            <button className="absolute -right-12 top-1/2 -translate-y-1/2 text-white text-3xl" 
            onClick={(e) => { e.stopPropagation(); setModalIndex((i) => (i! + 1) % allImages.length); }}>
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}