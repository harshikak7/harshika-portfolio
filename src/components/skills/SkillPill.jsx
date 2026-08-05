import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const widths = {
  sm: "w-44",
  md: "w-56",
  lg: "w-72",
  xl: "w-96",
};

const SkillPill = ({ skill }) => {
  const pillRef = useRef();

  useGSAP(() => {
    gsap.to(pillRef.current, {
      y: "+=8",
      duration: skill.duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return (
    <div
      ref={pillRef}
      className={`
        absolute
        ${widths[skill.size]}
        h-12 w-[220px]
        rounded-full
        border
        border-neutral-500
        bg-[#232323]
        text-white
        flex
        items-center
        justify-center
        text-base
        font-medium
        cursor-pointer
        select-none
        transition-transform
      `}
      style={{
        left: skill.x,
        top: skill.y,
      }}
    >
      {skill.title}
    </div>
  );
};

export default SkillPill;