import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  animate,
} from "framer-motion";

import carouselData from "../data/carouselData";

const Projects = () => {
  const carouselRef = useRef(null);
  const trackRef = useRef(null);

  const x = useMotionValue(0);

  const animationRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);

 const sizes = {
  phone: "h-[180px] md:h-[220px] lg:h-[300px]",
  desktop: "h-[220px] md:h-[260px] lg:h-[340px]",
  tablet: "h-[200px] md:h-[240px] lg:h-[315px]",
  card: "h-[140px] md:h-[170px] lg:h-[230px]",
};
  const items = [...carouselData, ...carouselData];
//scroll
  const startAutoScroll = () => {
    if (animationRef.current) {
      animationRef.current.stop();
    }

    const currentX = x.get();

    animationRef.current = animate(
      x,
      currentX - 1000,
      {
        duration: 25,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",

      }
    );
  };
  useEffect(() => {
    startAutoScroll();

    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, []);


  const handleDragStart = () => {
    setIsDragging(true);

    if (animationRef.current) {
      animationRef.current.stop();
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);

    startAutoScroll();
  };

  return (
    <section
      className="
        mt-10
        h-[600px]
        pt-10
        bg-[var(--bg)]
        overflow-hidden
        flex
        flex-col
        gap-16
      "
    >
     {/* Heading */}

      <div className="text-center">
        <h2 className="text-6xl md:text-7xl italic font-bold">
          What I do?
        </h2>

        <p className="mt-3 text-lg md:text-xl">
          (and love doing!)
        </p>
      </div>

     {/* Carousel */}

      <div
        ref={carouselRef}
        className={`
          relative
          w-full
          overflow-hidden
          select-none
          ${isDragging ? "cursor-grabbing" : "cursor-grab"}
        `}
      >
        <motion.div
          ref={trackRef}

          style={{
            x,
          }}

          className="
            flex
            items-end
            gap-6
            w-max
            px-10
          "

          drag="x" data-cursor="drag"
          dragConstraints={{
            left: -Infinity,
            right: Infinity,
          }}

          dragElastic={0.05}

          dragMomentum={false}

          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}

          whileTap={{
            cursor: "grabbing",
          }}
        >
          {items.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className="
                shrink-0
                transition-transform
                duration-300
              "
            >
              <img
                src={project.image}
                alt=""
                draggable={false}
                className={`
                  ${sizes[project.type]}
                  w-auto
                  object-contain
                  select-none
                  pointer-events-none
                `}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;