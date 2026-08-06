import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

const ProjectGallery = ({ gallery }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const x = useMotionValue(0);

  const [loopWidth, setLoopWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const animationRef = useRef(null);

  const sizes = {
    hero: "h-[430px] lg:h-[390px]",
    desktop: "h-[300px] lg:h-[360px]",
    desktopWide: "h-[350px] lg:h-[430px]",
    desktopTall: "h-[400px] lg:h-[420px]",
    mobile: "h-[400px] lg:h-[380px]",
    small: "h-[220px] lg:h-[270px]",
  };


  useEffect(() => {
    const calculateWidth = () => {
      if (!trackRef.current) return;

      // Since gallery is duplicated,
      // divide total width by 2.
      const totalWidth = trackRef.current.scrollWidth;

      setLoopWidth(totalWidth / 2);
    };

    const images = trackRef.current?.querySelectorAll("img");

    if (!images) return;

    let loadedImages = 0;

    const handleLoad = () => {
      loadedImages++;

      if (loadedImages >= images.length) {
        calculateWidth();
      }
    };

    images.forEach((image) => {
      if (image.complete) {
        loadedImages++;
      } else {
        image.addEventListener("load", handleLoad);
      }
    });

    calculateWidth();

    window.addEventListener("resize", calculateWidth);

    return () => {
      window.removeEventListener("resize", calculateWidth);

      images.forEach((image) => {
        image.removeEventListener("load", handleLoad);
      });
    };
  }, [gallery]);

  /*
  ========================================
  AUTO SCROLL
  ========================================
  */

  useEffect(() => {
    if (!loopWidth || isDragging) return;

    animationRef.current?.stop();

    const currentX = x.get();

    // If we have gone beyond one loop,
    // instantly move back by one set.
    if (currentX <= -loopWidth) {
      x.set(currentX + loopWidth);
    }

    animationRef.current = animate(
      x,
      -loopWidth,
      {
        duration: 35,
        ease: "linear",
        onComplete: () => {
          x.set(0);
        },
      }
    );

    return () => {
      animationRef.current?.stop();
    };
  }, [loopWidth, isDragging, x]);

  /*
  ========================================
  DRAG START
  ========================================
  */

  const handleDragStart = () => {
    setIsDragging(true);

    animationRef.current?.stop();
  };

  /*
  ========================================
  DRAG END
  ========================================
  */

  const handleDragEnd = () => {
    let currentX = x.get();

    /*
      Keep the position inside the duplicated loop.

      Example:

      -1200 → stays
      -2500 → becomes -500
    */

    if (currentX <= -loopWidth) {
      currentX += loopWidth;
      x.set(currentX);
    }

    if (currentX > 0) {
      currentX -= loopWidth;
      x.set(currentX);
    }

    setIsDragging(false);
  };

  /*
  ========================================
  DESKTOP
  ========================================
  */

  return (
    <>
      <div
        ref={containerRef}
        className="
          hidden
          md:block
          overflow-hidden
          select-none
          cursor-grab
          active:cursor-grabbing
        "
      >
        <motion.div
          ref={trackRef}
          style={{ x }}
          drag="x" data-cursor="drag"
          dragConstraints={{
            left: -loopWidth,
            right: 0,
          }}
          dragElastic={0.12}
          dragMomentum={true}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          whileTap={{
            cursor: "grabbing",
          }}
          className="
            flex
            items-end
            gap-7
            w-max
            py-6
            px-1
          "
        >
          {/* FIRST SET */}

          {gallery.map((item) => (
            <motion.div
              key={`first-${item.id}`}
              className="shrink-0"
              whileHover={{
                y: -5,
              }}
              transition={{
                duration: 0.25,
              }}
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

          {/* DUPLICATED SET */}

          {gallery.map((item) => (
            <motion.div
              key={`second-${item.id}`}
              className="shrink-0"
              whileHover={{
                y: -5,
              }}
              transition={{
                duration: 0.25,
              }}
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

      {/* ========================================
          MOBILE
      ======================================== */}

      <div
        className="
          md:hidden
          overflow-x-auto
          snap-x
          snap-mandatory
          scrollbar-hide
          select-none
        "
      >
        <div className="flex gap-5 px-5 py-4 w-max">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="snap-center shrink-0"
            >
              <img
                src={item.image}
                alt=""
                draggable={false}
                className="
                  h-[360px]
                  w-auto
                  rounded-3xl
                  object-contain
                  shadow-[0_18px_50px_rgba(0,0,0,.10)]
                "
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProjectGallery;