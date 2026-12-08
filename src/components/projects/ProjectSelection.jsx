import { createRef, useMemo } from "react";
import ProjectCard from "./ProjectCard";
import projectData from "../../data/projectData";

const ProjectSelection = () => {
  // One ref per card, so each card can follow the scroll of the card after it.
  const cardRefs = useMemo(() => projectData.map(() => createRef()), []);

  return (
    <section id="projects" className="bg-[var(--bg)] py-10">
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-6xl md:text-7xl font-bold italic">
          Design in action
        </h2>

        <p className="mt-3 text-lg md:text-xl text-black/60">
          (selected work)
        </p>
      </div>

      {/* Sticky card deck */}
      <div>
        {projectData.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={projectData.length}
            cardRef={cardRefs[index]}
            nextRef={cardRefs[index + 1]}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectSelection;
