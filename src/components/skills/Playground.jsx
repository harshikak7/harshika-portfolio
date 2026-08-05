import React, { useRef } from "react";
import SkillPill from "./SkillPill";

export default function Playground({ skills }) {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-6xl h-auto md:h-[560px] flex flex-wrap justify-center gap-2 md:block overflow-visible"
    >
      {skills.map((skill) => (
        <SkillPill key={skill.id} skill={skill} constraintsRef={containerRef} />
      ))}
    </div>
  );
}
