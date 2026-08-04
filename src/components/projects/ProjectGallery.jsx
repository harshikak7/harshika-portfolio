import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const ProjectGallery = ({ gallery }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const [dragWidth, setDragWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (!containerRef.current || !trackRef.current) return;

      setDragWidth(
        trackRef.current.scrollWidth - containerRef.current.offsetWidth
      );
    };

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, [gallery]);

  const sizes = {
    hero: "h-[430px] lg:h-[420px]",

    desktop: "h-[280px] lg:h-[360px]",

    desktopWide: "h-[340px] lg:h-[440px]",

    desktopTall: "h-[400px] lg:h-[460px]",

    mobile: "h-[400px] lg:h-[400px]",
    small:"h-[200px] lg:h-[300px]",
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
    >
      <motion.div
        ref={trackRef}
        drag="x"
        dragConstraints={{
          left: -dragWidth,
          right: 0,
        }}
        dragElastic={0.08}
        whileTap={{ cursor: "grabbing" }}
        className="flex items-end gap-7 w-max py-4"
      >
        {gallery.map((item) => (
          <motion.div
            key={item.id}
            transition={{
              duration: 0.25,
            }}
            className="shrink-0"
          >
            <img
              src={item.image}
              alt=""
              draggable={false}
              className={`
                ${sizes[item.type]}
                w-auto
                rounded-3xl
                object-contain
                shadow-[0_18px_50px_rgba(0,0,0,.10)]
                pointer-events-none
              `}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProjectGallery;