import { useEffect, useRef, useState } from "react";
import SkillCard from "./SkillCard";

export default function CorkBoard({ skills }) {
  const boardRef = useRef(null);

  const [playIntro, setPlayIntro] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayIntro(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.45,
      }
    );

    observer.observe(boardRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={boardRef}
      className="
        mx-auto
        mt-20

        w-full
        max-w-6xl

        grid
        grid-cols-2
        md:grid-cols-3

        gap-x-20
        gap-y-20

        justify-items-center
      "
    >
      {skills.map((skill, index) => (
        <SkillCard
          key={skill.id}
          skill={skill}
          autoFlip={playIntro && index === 0}
        />
      ))}
    </div>
  );
}