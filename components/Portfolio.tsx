'use client';
import React from "react";
import projects from "../app/lib/projects.json";
import PortfolioCard from "@/components/ui/PortfolioCard";


const Portfolio = () => {
  return (
    <section
      className="w-full px-4 sm:px-6 md:px-10 lg:px-16 py-10"
      aria-label="Project Portfolio"
    >
      <div
        role="list"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
      >
         {projects.map((project) => (
        <PortfolioCard key={project.id.toString()} project={{ ...project, id: project.id.toString() }}  />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
