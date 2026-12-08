import React from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectGallery from "./ProjectGallery";
import { motion, useScroll, useTransform } from "framer-motion";
import useScrollIn from "../../hooks/useScrollIn";
import useMediaQuery from "../../hooks/useMediaQuery";

/*
  DECK SETTINGS
  Each card sticks a little lower than the one before it, so a strip of
  every earlier card peeks out above the front card. When the next card
  slides over a card, that card shrinks (from its top centre) and dims.
  All values come from the card's index and the total card count.
*/
const BASE_TOP = 32; // px, same as the old `top-8`

const DECK = {
  desktop: { step: 14, shrinkFront: 0.04, shrinkBack: 0.08 }, // 0.96 → 0.92
  mobile: { step: 8, shrinkFront: 0.02, shrinkBack: 0.04 }, // 0.98 → 0.96
};

const DIM = 0.12; // black overlay opacity on a covered card (≈ brightness 0.88)

const stickyTop = (index, step) => BASE_TOP + index * step;

// The card right behind the front one shrinks least; the oldest shrinks most.
const coveredScale = (index, total, { shrinkFront, shrinkBack }) => {
  const covered = total - 1; // the last card is never covered
  if (covered <= 1) return 1 - shrinkFront;

  const depth = (covered - 1 - index) / (covered - 1); // 0 = front … 1 = oldest
  return 1 - (shrinkFront + (shrinkBack - shrinkFront) * depth);
};

const ProjectCard = ({ project, index, total, cardRef, nextRef }) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const deck = isDesktop ? DECK.desktop : DECK.mobile;

  const isLast = index === total - 1;
  const top = stickyTop(index, deck.step);
  const nextTop = stickyTop(index + 1, deck.step);
  const targetScale = isLast ? 1 : coveredScale(index, total, deck);

  // Entry: this card sliding up into place.
  const { scale: enterScale, y: enterY } = useScrollIn(cardRef);

  // Cover: progress of the NEXT card, from entering the viewport to sticking
  // just below this one. The last card has no next card, so it never changes.
  const { scrollYProgress: coverProgress } = useScroll({
    target: isLast ? cardRef : nextRef,
    offset: ["start end", `start ${nextTop}px`],
  });

  const coverScale = useTransform(coverProgress, (p) =>
    isLast ? 1 : 1 - (1 - targetScale) * p
  );
  const dim = useTransform(coverProgress, (p) => (isLast ? 0 : DIM * p));

  return (
    <section
      ref={cardRef}
      className="sticky"
      style={{ top, zIndex: index + 1 }}
    >
      <motion.div
        style={{
          scale: enterScale,
          y: enterY,
        }}
        className="mx-auto w-full max-w-[1350px] px-8 lg:px-12"
      >
        <motion.div style={{ scale: coverScale, transformOrigin: "50% 0%" }}>
          <article className="relative overflow-hidden rounded-[36px] bg-white px-8 pt-14 pb-0  sm:px-12 lg:px-16">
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
                {project.live && (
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
                )}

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

            {/* Dims this card as the next one covers it */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: dim }}
              className="pointer-events-none absolute inset-0 bg-black"
            />
          </article>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ProjectCard;
