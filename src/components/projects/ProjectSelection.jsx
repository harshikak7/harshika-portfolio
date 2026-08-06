import React from "react";
import ProjectCard from "./ProjectCard";
import projectData from "../../data/projectData";

const ProjectSelection = () => {
  return (
    <section id="projects" className="bg-[var(--bg)] py-10">
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-6xl md:text-7xl font-bold italic">
          Design in action
        </h2>

        <p className="mt-3 text-lg md:text-xl text-black/60">
          (and love doing!)
        </p>
      </div>

      {/* Sticky Cards */}
      <div>
        {projectData.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectSelection;