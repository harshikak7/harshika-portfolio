import CorkBoard from "./CorkBoard";
import skillsData from "../../data/skillsData";

export default function SkillsSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden px-6 pt-8"
      style={{
        backgroundColor: "#F7F5F0",
        backgroundImage: `
      radial-gradient(rgba(0,0,0,.018) 1px, transparent 1px),
      radial-gradient(rgba(255,255,255,.35) 1px, transparent 1px)
    `,
        backgroundSize: "5px 5px, 7px 7px",
        backgroundPosition: "0 0, 2px 2px",
      }}
    >
      {/* Heading */}
 {/* Heading */}
      <div className="mb-20 text-center">
        <h2 className="text-6xl md:text-7xl font-bold italic">
          What I bring?
        </h2>

        <p className="mt-3 text-lg md:text-xl text-black/60">
          (to a team!)
        </p>
      </div>

      {/* Cork Board */}
      <div className="relative z-10">
        <CorkBoard skills={skillsData} />
      </div>
    </section>
  );
}
