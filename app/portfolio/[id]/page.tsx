"use client";
import { useParams } from "next/navigation";
import projects from "@/app/lib/projects.json";
import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";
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
      {/* Hero Image */}
      <div className="relative h-[50vh] sm:h-[60vh] w-full">
        <Image
          src={project.thumbnail}
          alt={project.title || project.text || "Project thumbnail"}
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-14 sm:py-20 space-y-12">
        {/* Back Button */}
        <Link
          href="/portfolio"
          className="flex items-center font-Int gap-2 text-[#1c1c1c] hover:text-black transition-colors w-fit"
        >
          <FaArrowLeftLong className="h-5 w-5" />
          <span className="uppercase text-sm font-medium tracking-wide">
            Back to Projects
          </span>
        </Link>

        {/* Project Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-Play leading-tight">
          {project.title || project.text}
        </h1>

        {/* Project Details */}
        <div className="bg-[#EAE7DC] p-6 sm:p-8 rounded-xl shadow-lg font-Int">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <DetailItem label="Type" value={project.type} />
            <DetailItem label="Location" value={project.location} />
            <DetailItem label="Description" value={project.description} />
          </div>
        </div>

        {/* Project Images */}
        <div className="space-y-10 sm:space-y-16">
          <ImageRow images={[project.images[0], project.images[1]]} onClick={setModalImage} />
          <ImageBlock src={project.images[2]} alt="Project image 3" full onClick={setModalImage} />
          <ImageRow images={[project.images[3], project.images[4]]} onClick={setModalImage} />
          <ImageBlock src={project.images[5]} alt="Project image 6" full onClick={setModalImage} />
        </div>
      </div>

      {/* Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-5xl w-full h-[80vh] rounded-lg overflow-hidden bg-black">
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
function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h4 className="text-sm sm:text-md font-semibold uppercase mb-1">{label}</h4>
      <p className="text-sm sm:text-base text-gray-800 leading-relaxed">{value}</p>
    </div>
  );
}

/* Two-column row of images */
function ImageRow({ images, onClick }: { images: string[]; onClick?: (src: string) => void }) {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {images.map((src, i) => (
        <ImageBlock key={i} src={src} alt={`Project image ${i + 1}`} onClick={onClick} />
      ))}
    </div>
  );
}

/* Single image block */
function ImageBlock({
  src,
  alt,
  full = false,
  onClick,
}: {
  src: string;
  alt: string;
  full?: boolean;
  onClick?: (src: string) => void;
}) {
  return (
    <div
      className={`relative ${full ? "w-full" : "w-full lg:w-1/2"} h-[400px] sm:h-[500px] rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer`}
      onClick={() => onClick?.(src)}
    >
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}
