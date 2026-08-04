import React, { useState } from "react";
import { motion } from "framer-motion";

const colors = [
  "#F4B400", // Yellow
  "#7C3AED", // Purple
  "#2563EB", // Blue
  "#10B981", // Green
  "#EC4899", // Pink
  "#F97316", // Orange
  "#111827", // Black
];

export default function SkillPill({
  title,
  top,
  left,
  floatY,
  duration,
  constraintsRef,
}) {
  const [dragging, setDragging] = useState(false);

  const color =
    colors[
      Math.abs(
        title.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0)
      ) % colors.length
    ];

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.15}
      dragMomentum={false}
      dragTransition={{
        bounceStiffness: 320,
        bounceDamping: 22,
      }}
      onDragStart={() => setDragging(true)}
      onDragEnd={() => setDragging(false)}
      whileHover={{
        scale: 1.06,
        rotate: 1,
        y: -4,
        backgroundColor: color,
        color: "#ffffff",
        boxShadow: "0 24px 50px rgba(0,0,0,.15)",
        cursor: "grab",
      }}
      whileTap={{
        scale: 1.03,
        rotate: 2,
        cursor: "grabbing",
      }}
      whileDrag={{
        scale: 1.08,
        rotate: 2,
        zIndex: 999,
        boxShadow: "0 30px 70px rgba(0,0,0,.18)",
      }}
      animate={{
        y: dragging ? 0 : [0, floatY, 0],
        rotate: dragging ? 0 : [0, -1, 1, 0],
      }}
      transition={{
        y: {
          duration,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        },
        rotate: {
          duration: duration + 1,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        },
      }}
      style={{
        top,
        left,
      }}
      className="
        md:absolute
        z-10
        select-none
        whitespace-nowrap

        rounded-[20px]
        border
        border-black/5

        bg-[#FCFBF8]

        px-6
        py-3

        text-[18px]
        md:text-base

        font-serif
        font-medium

        text-black

        shadow-[0_10px_28px_rgba(0,0,0,.05)]

        transition-colors
        duration-300
      "
    >
      {title}
    </motion.div>
  );
}