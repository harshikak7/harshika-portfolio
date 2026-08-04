import React from "react";
import ProjectCard from "./ProjectCard";
import projectData from "../../data/projectData";

const ProjectSelection = () => {
  return (
    <section className="bg-[var(--bg)]">
      {projectData.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </section>
  );
};

export default ProjectSelection;