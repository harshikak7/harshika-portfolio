import React from "react";
import Playground from "../skills/Playground";
import skillsData from "../../data/skillsData";

export default function SkillsSection() {
  return (
    <section className="relative w-full min-h-screen bg-[#F7F5F0] text-gray-900 flex flex-col items-center justify-start pt-2 px-6 overflow-hidden">
      <div className="text-center z-20 mb-0 select-none">
        <h2 className="font-serif italic text-5xl md:text-6xl font-normal tracking-tight text-black">
          What I bring
        </h2>

        <p className="mt-2 text-sm md:text-base font-sans tracking-wide text-gray-700">
          to a team
        </p>
      </div>

      <Playground skills={skillsData} />
    </section>
  );
}