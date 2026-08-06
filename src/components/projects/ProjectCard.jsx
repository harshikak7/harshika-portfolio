import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectGallery from "./ProjectGallery";
import { motion, useScroll, useTransform } from "framer-motion";

const ProjectCard = ({ project }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  const opacity = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  return (
    <section ref={ref} className="sticky top-8 bg-[var(--bg)]">
      <motion.div
        style={{
          scale,
          y,
          opacity,
        }}
        className="mx-auto w-full max-w-[1350px] px-8 lg:px-12"
      >
        <article className="overflow-hidden rounded-[36px] bg-white px-8 pt-14 pb-0  sm:px-12 lg:px-16">
          <div className="mx-auto flex w-full max-w-[1100px] flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-2">
            <div className="max-w-2xl">
              <h2 className="text-5xl font-semibold italic leading-[1.05] lg:text-6xl">
                {project.title}
              </h2>
{/* 
              <p className="mt-3 text-xl text-black/55">{project.subtitle}</p> */}

              <p className="mt-2 text-base   leading-8 text-black/65">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-sm text-black/45">
                {project.stack.map((tech, index) => (
                  <React.Fragment key={tech}>
                    <span>{tech}</span>
                    {index !== project.stack.length - 1 && <span>•</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 gap-5 lg:flex-col lg:items-end">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 whitespace-nowrap text-base font-medium"
              >
                Live
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 whitespace-nowrap text-base font-medium hover:text-black"
                >
                  Github
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              )}
            </div>
          </div>

          <div className="pt-4 -mx-8 sm:-mx-12 lg:-mx-16">
            <ProjectGallery gallery={project.gallery} />
          </div>
        </article>
      </motion.div>
    </section>
  );
};

export default ProjectCard;
