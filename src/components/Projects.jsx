import React, { useRef } from "react";
import { motion } from "framer-motion";
import carouselData from "../data/carouselData";

const Projects = () => {
  const carouselRef = useRef(null);

  const sizes = {
    phone: "h-[220px]",
    desktop: "h-[260px]",
    tablet: "h-[240px]",
    card: "h-[170px]",
  };

  return (
    <section
      id="projects"
      className="mt-10 h-[600px] pt-22 bg-[var(--bg)] overflow-hidden flex flex-col gap-16"
    >
      <div className="text-center">
        <h2 className="text-6xl md:text-7xl italic font-bold">
          What I do?
        </h2>

        <p className="mt-3 text-lg md:text-xl">
          (and love doing!)
        </p>
      </div>

      <motion.div
        ref={carouselRef}
        className="cursor-grab overflow-hidden active:cursor-grabbing"
      >
        <motion.div
          drag="x"
          dragConstraints={carouselRef}
          dragElastic={0.08}
          whileTap={{ cursor: "grabbing" }}
          className="flex items-end gap-6 w-max px-10"
        >
          {carouselData.map((project) => (
            <div
              key={project.id}
              className="shrink-0  transition-all duration-300"
            >
              <img
                src={project.image}
                alt=""
                draggable={false}
                className={`${sizes[project.type]} w-auto object-contain select-none pointer-events-none`}
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
{/* 
      <div className="text-center">
        <h2 className="text-6xl md:text-7xl italic font-bold">
          Design in action
        </h2>

        <p className="mt-3 text-lg md:text-xl">
          (and love doing!)
        </p>
      </div> */}
    </section>
  );
};

export default Projects;