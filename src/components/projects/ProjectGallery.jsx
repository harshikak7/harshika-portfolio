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
    hero: "h-[430px] lg:h-[360px]",
    desktop: "h-[280px] lg:h-[340px]",
    desktopWide: "h-[340px] lg:h-[420px]",
    desktopTall: "h-[400px] lg:h-[400px]",
    mobile: "h-[400px] lg:h-[380px]",
    small: "h-[200px] lg:h-[260px]",
  };

  return (
    <>
      {/* ================= Desktop / Tablet ================= */}

      <div
        ref={containerRef}
        className="hidden md:block overflow-hidden cursor-grab active:cursor-grabbing select-none"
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
            <motion.div key={item.id} className="shrink-0">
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

      {/* ================= Mobile ================= */}

      <div className="md:hidden overflow-x-auto snap-x snap-mandatory scrollbar-hide">
        <div className="flex gap-5 px-5 py-2 w-max">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="snap-center shrink-0"
            >
              <img
                src={item.image}
                alt=""
                draggable={false}
                className="h-[360px] w-auto rounded-3xl object-contain shadow-[0_18px_50px_rgba(0,0,0,.10)]"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProjectGallery;