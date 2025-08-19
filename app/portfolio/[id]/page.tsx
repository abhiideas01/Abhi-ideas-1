"use client";
import { useParams } from "next/navigation";
import projects from "@/app/lib/projects.json";
import Link from "next/link";
import { FaArrowLeft, FaMapMarkerAlt, FaInfoCircle, FaTag } from "react-icons/fa";
import Image from "next/image";
import { useState } from "react";

interface Project {
  id: number;
  thumbnail: string;
  title: string;
  text?: string;
  type: string;
  location: string;
  description: string;
  images: string[];
}

export default function ProjectDetail() {
  const params = useParams();
  const id = params?.id as string;
  const [modalImage, setModalImage] = useState<string | null>(null);

  const project: Project | undefined = projects.find(
    (p) => p.id.toString() === id
  );

  if (!project) {
    return (
      <section className="h-screen bg-white flex items-center justify-center font-Int px-4">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1c1c1c] mb-4">
            Project Not Found
          </h1>
          <Link href="/">
            <button className="text-[#1c1c1c] hover:underline">
              Back to Home
            </button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="text-[#1c1c1c]">
      {/* Hero Section with overlay + title */}
      <div className="relative h-[60vh] sm:h-[75vh] w-full">
        <Image
          src={project.thumbnail}
          alt={project.title || project.text || "Project thumbnail"}
          fill
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-10 left-6 sm:left-16 text-white">
          <h1 className="text-3xl sm:text-5xl font-Play font-bold drop-shadow-lg">
            {project.title || project.text}
          </h1>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-16 py-14 sm:py-20 space-y-14">
        {/* Back Button */}
        <Link
          href="/portfolio"
          className="flex items-center font-Int gap-2 text-[#1c1c1c] hover:text-black transition-colors w-fit"
        >
          <FaArrowLeft className="h-5 w-5" />
          <span className="uppercase text-sm font-medium tracking-wide">
            Back to Projects
          </span>
        </Link>

        {/* Project Details Card */}
        <div className="bg-[#EAE7DC] backdrop-blur-lg p-8 rounded-2xl shadow-lg font-Int ">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <DetailItem icon={<FaTag />} label="Type" value={project.type} />
            <DetailItem icon={<FaMapMarkerAlt />} label="Location" value={project.location} />
            <DetailItem icon={<FaInfoCircle />} label="Description" value={project.description} />
          </div>
        </div>

        {/* Project Images in a masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
          {project.images.map((src, i) => (
            <div
              key={i}
              className="relative w-full mb-6 break-inside-avoid rounded-lg overflow-hidden shadow-lg cursor-pointer group"
              onClick={() => setModalImage(src)}
            >
              <Image
                src={src}
                alt={`Project image ${i + 1}`}
                width={800}
                height={600}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}

          {/* Thumbnail at bottom */}
          <div
            className="relative w-full mb-6 break-inside-avoid rounded-lg overflow-hidden shadow-lg cursor-pointer group"
            onClick={() => setModalImage(project.thumbnail)}
          >
            <Image
              src={project.thumbnail}
              alt="Project thumbnail (recap)"
              width={800}
              height={600}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-6xl w-full h-[85vh] rounded-lg overflow-hidden bg-black">
            <Image src={modalImage} alt="Modal image" fill className="object-contain" />
            <button
              className="absolute top-4 right-4 text-white text-4xl font-bold hover:text-gray-300"
              onClick={(e) => {
                e.stopPropagation();
                setModalImage(null);
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/* Detail item for project info */
function DetailItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 text-gray-700 font-semibold uppercase tracking-wide text-sm">
        {icon} {label}
      </div>
      <p className="text-gray-800 text-base leading-relaxed">{value}</p>
    </div>
  );
}
