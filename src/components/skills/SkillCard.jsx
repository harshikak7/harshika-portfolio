import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./skills.css";

export default function SkillCard({ skill, autoFlip = false }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!autoFlip) return;

    const flip = setTimeout(() => {
      setFlipped(true);
    }, 800);

    const unflip = setTimeout(() => {
      setFlipped(false);
    }, 2300);

    return () => {
      clearTimeout(flip);
      clearTimeout(unflip);
    };
  }, [autoFlip]);

  return (
    <motion.div
      drag 
      dragMomentum={true}
      dragElastic={0.12}
      data-cursor="drag"
      dragTransition={{
        bounceStiffness: 300,
        bounceDamping: 25,
      }}
      whileDrag={{
        scale: 1.04,
        cursor: "grabbing",
        zIndex: 50,
      }}
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      onTap={() => setFlipped((prev) => !prev)}
      className="
        relative
        w-[165px]
        h-[130px]

        md:w-[185px]
        md:h-[145px]

        cursor-grab
        active:cursor-grabbing

        select-none

        touch-none

        z-10
      "
      style={{
        rotate: skill.rotate,
      }}
    >
      {/* ================= PIN / TAPE ================= */}

      {skill.accessory === "pin" ? (
        <div
          className="
            absolute
            -top-2
            left-1/2
            -translate-x-1/2

            w-4
            h-4

            rounded-full

            shadow-md

            z-20

            pointer-events-none
          "
          style={{
            background: skill.color,
          }}
        />
      ) : (
        <div
          className="
            absolute
            -top-2
            left-1/2
            -translate-x-1/2

            w-14
            h-5

            opacity-80

            rotate-[-4deg]

            z-20

            pointer-events-none
          "
          style={{
            background: skill.color,
          }}
        />
      )}

      {/* ================= FLIP CONTAINER ================= */}

      <div
        className={`
          card-inner
          ${flipped ? "flipped" : ""}
        `}
      >
        {/* ================= FRONT ================= */}

        <div
          className="
            card-face

            bg-[#FFFDF6]

            rounded-sm

            shadow-[0_6px_16px_rgba(0,0,0,.12)]

            flex
            flex-col
            justify-center
            items-center
            text-center

            p-5

            pointer-events-none
          "
        >
          <h3
            className="
              font-[var(--font-heading)]

              text-[22px]

              leading-tight
            "
          >
            {skill.title}
          </h3>

          <span
            className="
              mt-3

              text-[10px]

              tracking-[0.18em]

              uppercase

              text-neutral-500
            "
          >
            {skill.tag}
          </span>
        </div>

        {/* ================= BACK ================= */}

        <div
          className="
            card-face
            card-back

            bg-[#FFFDF6]

            rounded-sm

            shadow-[0_6px_16px_rgba(0,0,0,.12)]

            flex
            items-center
            justify-center

            p-5

            text-center

            pointer-events-none
          "
        >
          <p
            className="
              font-[var(--font-heading)]

              italic

              text-lg

              leading-snug
            "
          >
            {skill.note}
          </p>
        </div>
      </div>
    </motion.div>
  );
}