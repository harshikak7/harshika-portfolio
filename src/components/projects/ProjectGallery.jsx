import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useInView,
} from "framer-motion";

// Seconds one full set of images takes to scroll past.
const LOOP_DURATION = 35;

// Image heights per gallery item `type`.
const sizes = {
  hero: "h-[430px] lg:h-[390px]",
  desktop: "h-[300px] lg:h-[360px]",
  desktopWide: "h-[350px] lg:h-[430px]",
  desktopTall: "h-[400px] lg:h-[420px]",
  mobile: "h-[400px] lg:h-[380px]",
  small: "h-[220px] lg:h-[270px]",
};

// Used when an item has a missing or unknown `type`.
const DEFAULT_SIZE = sizes.desktop;

const sizeFor = (type) => sizes[type] ?? DEFAULT_SIZE;

/*
  SHARED IMAGE FRAME
  Every gallery image sits in the same frame: rounded, clipped, soft shadow.

  Most screenshots already have a light grey device bezel baked into the PNG
  (rgb 214, transparent rounded corners), so they get no extra border.
  Images marked `framed: true` in projectData have no bezel of their own, so
  the frame draws one: a thin border plus a padded bezel in the same grey,
  which makes them match the baked-in ones.
*/
const FRAME_BEZEL = "bg-[#d6d6d6]"; // matches the baked-in bezel colour

const GalleryImage = ({ item, sizeClass }) => (
  <div
    className={`
      ${sizeClass}
      flex
      w-auto
      overflow-hidden
      rounded-3xl
      shadow-[0_18px_50px_rgba(0,0,0,.10)]
      ${item.framed ? `border border-black/10 p-2 ${FRAME_BEZEL}` : ""}
    `}
  >
    <img
      src={item.image}
      alt={item.alt ?? ""}
      draggable={false}
      className={`
        h-full
        w-auto
        max-w-none
        pointer-events-none
        ${item.framed ? "rounded-2xl object-cover" : "object-contain"}
      `}
    />
  </div>
);

const ProjectGallery = ({ gallery }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  const x = useMotionValue(0);

  // Width of ONE set of images, including the gap before the duplicate set.
  const [loopWidth, setLoopWidth] = useState(0);

  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);

  // Don't animate galleries that are off screen.
  const isInView = useInView(containerRef, { margin: "200px" });

  /*
  ========================================
  MEASURE ONE SET
  ========================================
  Distance from the first image of set 1 to the first image of set 2:
  exactly one period of the loop (images + gaps), so the wrap is seamless.
  ResizeObserver re-measures when images load or the window resizes.
  */

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const first = track.children[0];
      const firstOfCopy = track.children[gallery.length];
      if (!first || !firstOfCopy) return;

      setLoopWidth(firstOfCopy.offsetLeft - first.offsetLeft);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);

    return () => observer.disconnect();
  }, [gallery]);

  /*
  ========================================
  AUTO SCROLL
  ========================================
  Moves x left at a constant speed (one set per LOOP_DURATION seconds)
  and wraps by one set width, so it loops forever. Paused while hovered,
  dragged, settling after a drag, or off screen; it always resumes from
  the current x.
  */

  useAnimationFrame((_, delta) => {
    if (!loopWidth || !isInView) return;
    if (isHoveredRef.current || isDraggingRef.current) return;

    // Let drag momentum / snap-back finish before taking over again.
    if (x.isAnimating()) return;

    // Clamp so a background tab doesn't cause a big jump on return.
    const dt = Math.min(delta, 100) / 1000;
    const speed = loopWidth / LOOP_DURATION;

    let next = x.get() - speed * dt;

    if (next <= -loopWidth) next += loopWidth;
    if (next > 0) next -= loopWidth;

    x.set(next);
  });

  /*
  ========================================
  DRAG
  ========================================
  */

  const handleDragStart = () => {
    isDraggingRef.current = true;
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;
  };

  const renderSet = (prefix) =>
    gallery.map((item) => (
      <motion.div
        key={`${prefix}-${item.id}`}
        className="shrink-0"
        whileHover={{
          y: -5,
        }}
        transition={{
          duration: 0.25,
        }}
      >
        <GalleryImage item={item} sizeClass={sizeFor(item.type)} />
      </motion.div>
    ));

  /*
  ========================================
  DESKTOP
  ========================================
  */

  return (
    <>
      <div
        ref={containerRef}
        onPointerEnter={() => {
          isHoveredRef.current = true;
        }}
        onPointerLeave={() => {
          isHoveredRef.current = false;
        }}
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
          {renderSet("first")}

          {/* DUPLICATED SET */}
          {renderSet("second")}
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
              <GalleryImage item={item} sizeClass="h-[360px]" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProjectGallery;
